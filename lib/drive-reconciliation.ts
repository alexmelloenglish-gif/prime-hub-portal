import { createHash } from 'node:crypto'
import { ExternalAccountClient } from 'google-auth-library'
import { getVercelOidcToken } from '@vercel/oidc'
import studentRegistry from '@/data/students/student-core-registry.json'
import { getPrismaClient } from '@/lib/prisma'
import { resolveExistingDriveTranscriptDisposition } from '@/lib/pipeline/retry-eligibility'
import { extractGoogleDocsTranscript, type GoogleDocsTranscriptExtraction } from '@/lib/google-docs-transcript-extraction'
import {
  SYNTHETIC_INGESTION_MODE,
  resolveSyntheticFixtureIdentity,
  syntheticFixtureProvenance,
  type SyntheticFixtureStudent,
} from '@/lib/synthetic-fixture'

const DRIVE_API = 'https://www.googleapis.com/drive/v3'
const DOCS_API = 'https://docs.googleapis.com/v1'
const GOOGLE_MEET_ROOT_FOLDER_ID = process.env.GOOGLE_MEET_ROOT_FOLDER_ID?.trim() || '1LipcZbo-LNgCNOvjYzFpOzecOf4byDGL'
const PROCESSED_FOLDER_ID = process.env.GOOGLE_DRIVE_PROCESSED_FOLDER_ID?.trim() || '1omPN8i31cwFeBLzEyQ5yOKnbmhMnhnO7'
const INGEST_URL = process.env.PRIME_PIPELINE_INGEST_URL?.trim() || 'https://www.primedigitalhub.com.br/api/pipeline/ingest'
const PROJECT_NUMBER = '567332591101'
const VERCEL_TEAM_SLUG = 'prime-digital-hun-dasboard'
const VERCEL_PROJECT_SLUG = 'prime-hub-portal'
// WIF pool/provider for the Drive service account. Defaults preserve the
// production federation exactly; Preview overrides via DRIVE_WIF_* envs
// (target preview only) to use the dedicated preview provider.
function resolveWifIdentifier(value: string | undefined, fallback: string): string {
  const normalized = value?.trim().toLowerCase() || ''
  return /^[a-z][a-z0-9-]{2,62}$/.test(normalized) ? normalized : fallback
}
const WIF_POOL_ID = resolveWifIdentifier(process.env.DRIVE_WIF_POOL_ID, 'vercel-prod')
const WIF_PROVIDER_ID = resolveWifIdentifier(process.env.DRIVE_WIF_PROVIDER_ID, 'vercel')
const DRIVE_SERVICE_ACCOUNT = 'prime-drive-pipeline-worker@prime-hub-portal.iam.gserviceaccount.com'
const GOOGLE_DOC_MIME = 'application/vnd.google-apps.document'
const GOOGLE_FOLDER_MIME = 'application/vnd.google-apps.folder'
const EXCLUDED_FOLDER_NAMES = new Set(['processados', 'legacy meet recordings'])
const MAX_SOURCE_READS_PER_RUN = 10

const INSUFFICIENT_PATTERNS = [
  /insufficient conversation/i,
  /not enough conversation/i,
  /no conversation/i,
  /no transcript/i,
  /could not generate (?:a )?transcript/i,
  /couldn't generate (?:a )?transcript/i,
  /transcription unavailable/i,
]

type DriveFile = {
  id: string
  name: string
  mimeType: string
  modifiedTime?: string
  md5Checksum?: string
  webViewLink?: string
  parents?: string[]
  createdTime?: string
}

type DriveListResponse = {
  files?: DriveFile[]
  nextPageToken?: string
}

type RegistryStudent = (typeof studentRegistry.students)[number]

type TriageResult = {
  status: 'usable_transcript' | 'ambiguous_identity' | 'insufficient_transcript'
  student?: RegistryStudent
  identityMatches: string[]
  reason: string
}

type ReconciliationResult = {
  folderId: string
  scanned: number
  alreadyIngested: number
  sourceReads: number
  submitted: number
  duplicates: number
  quarantined: number
}

function normalizeForMatch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function sha256(value: string): string {
  return createHash('sha256').update(value).digest('hex')
}

function safeFileRef(fileId: string): string {
  return sha256(fileId).slice(0, 12)
}

function extractDate(value: string): string | undefined {
  const match = value.match(/(20\d{2})[-_/](\d{2})[-_/](\d{2})/)
  return match ? `${match[1]}-${match[2]}-${match[3]}` : undefined
}

function studentNameTokens(student: RegistryStudent): string[] {
  return [...new Set(
    `${student.studentName} ${student.canonicalEmail} ${student.emailAliases.join(' ')}`
      .split(/[^a-zA-ZÀ-ÿ0-9@.]+/)
      .map(normalizeForMatch)
      .filter((token) => token.length >= 4)
  )]
}

function hasBodyIdentityMatch(student: RegistryStudent, transcript: string): boolean {
  const normalizedBody = normalizeForMatch(transcript)
  const canonicalName = normalizeForMatch(student.studentName)
  const canonicalEmail = normalizeForMatch(student.canonicalEmail)
  const emailLocalPart = normalizeForMatch(student.canonicalEmail.split('@')[0] || '')
  return normalizedBody.includes(canonicalName) || normalizedBody.includes(canonicalEmail) || normalizedBody.includes(emailLocalPart)
}

function hasStrongFileNameMatch(student: RegistryStudent, fileName: string): boolean {
  const fileTokens = new Set(normalizeForMatch(fileName).split(' ').filter((token) => token.length >= 4))
  const canonicalTokens = normalizeForMatch(student.studentName).split(' ').filter((token) => token.length >= 4)
  const matchedTokens = canonicalTokens.filter((token) => fileTokens.has(token))
  return canonicalTokens.length >= 2 && matchedTokens.length >= Math.ceil(canonicalTokens.length * 0.75)
}

function hasSpeakerLabelMatch(student: RegistryStudent, transcript: string): boolean {
  const firstName = normalizeForMatch(student.studentName.split(/\s+/)[0] || '')
  if (!firstName) return false
  return transcript.split(/\r?\n/).some((line) => {
    const separator = line.indexOf(':')
    if (separator <= 0 || separator > 80) return false
    return normalizeForMatch(line.slice(0, separator)) === firstName
  })
}

function classifyTranscript(file: DriveFile, transcript: string): TriageResult {
  const normalizedName = normalizeForMatch(file.name)
  const nameMatches = studentRegistry.students.filter((student) =>
    studentNameTokens(student).some((token) => normalizedName.includes(token))
  )
  const strongFileMatches = nameMatches.filter((student) => hasStrongFileNameMatch(student, file.name))
  const bodyMatches = nameMatches.filter((student) =>
    hasBodyIdentityMatch(student, transcript) ||
    (strongFileMatches.length === 1 && strongFileMatches[0].studentId === student.studentId && hasSpeakerLabelMatch(student, transcript))
  )
  const trimmed = transcript.trim()

  if (!trimmed || trimmed.length < 800 || INSUFFICIENT_PATTERNS.some((pattern) => pattern.test(trimmed))) {
    return {
      status: 'insufficient_transcript',
      identityMatches: nameMatches.map((student) => student.studentId),
      reason: 'Transcript content is empty, below the minimum threshold, or explicitly unavailable.',
    }
  }

  if (bodyMatches.length !== 1) {
    return {
      status: 'ambiguous_identity',
      identityMatches: bodyMatches.map((student) => student.studentId),
      reason: 'The worker requires exactly one registry identity confirmed by both filename and transcript content.',
    }
  }

  return {
    status: 'usable_transcript',
    student: bodyMatches[0],
    identityMatches: [bodyMatches[0].studentId],
    reason: 'Filename and transcript content identify one canonical student; downstream review remains mandatory.',
  }
}

function getProviderAudience(): string {
  return `https://iam.googleapis.com/projects/${PROJECT_NUMBER}/locations/global/workloadIdentityPools/${WIF_POOL_ID}/providers/${WIF_PROVIDER_ID}`
}

function getStsAudience(): string {
  return `//iam.googleapis.com/projects/${PROJECT_NUMBER}/locations/global/workloadIdentityPools/${WIF_POOL_ID}/providers/${WIF_PROVIDER_ID}`
}

function getDriveAuth() {
  const providerAudience = getProviderAudience()
  const stsAudience = getStsAudience()
  const auth = ExternalAccountClient.fromJSON({
    type: 'external_account',
    audience: stsAudience,
    scopes: [
      'https://www.googleapis.com/auth/drive.readonly',
      'https://www.googleapis.com/auth/documents.readonly',
    ],
    subject_token_type: 'urn:ietf:params:oauth:token-type:jwt',
    token_url: 'https://sts.googleapis.com/v1/token',
    service_account_impersonation_url:
      `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/` +
      `${encodeURIComponent(DRIVE_SERVICE_ACCOUNT)}:generateAccessToken`,
    subject_token_supplier: {
      getSubjectToken: async () => getVercelOidcToken({
        audience: providerAudience,
        team: VERCEL_TEAM_SLUG,
        project: VERCEL_PROJECT_SLUG,
      }),
    },
  })

  if (!auth) throw new Error('drive_wif_client_unavailable')
  return auth
}

async function driveRequest<T>(auth: ReturnType<typeof getDriveAuth>, url: string): Promise<T> {
  const authHeaders = await auth.getRequestHeaders()
  const headers = new Headers(authHeaders)
  headers.set('Accept', 'application/json')
  const response = await fetch(url, { headers, cache: 'no-store' })
  if (!response.ok) throw new Error(`drive_http_${response.status}`)
  return response.json() as Promise<T>
}

async function listDriveChildren(auth: ReturnType<typeof getDriveAuth>, folderId: string): Promise<DriveFile[]> {
  const files: DriveFile[] = []
  let pageToken: string | undefined

  do {
    const params = new URLSearchParams({
      q: `'${folderId}' in parents and trashed = false and (mimeType = '${GOOGLE_DOC_MIME}' or mimeType = '${GOOGLE_FOLDER_MIME}')`,
      pageSize: '100',
      orderBy: 'modifiedTime desc',
      fields: 'files(id,name,mimeType,modifiedTime,md5Checksum,webViewLink,createdTime,parents),nextPageToken',
    })
    if (pageToken) params.set('pageToken', pageToken)
    const result = await driveRequest<DriveListResponse>(auth, `${DRIVE_API}/files?${params.toString()}`)
    files.push(...(result.files || []))
    pageToken = result.nextPageToken
  } while (pageToken)

  return files
}

async function listDriveTranscriptsRecursively(auth: ReturnType<typeof getDriveAuth>, rootFolderId: string): Promise<DriveFile[]> {
  const documents: DriveFile[] = []
  const visitedFolders = new Set<string>()

  async function walk(folderId: string): Promise<void> {
    if (visitedFolders.has(folderId)) return
    visitedFolders.add(folderId)

    const children = await listDriveChildren(auth, folderId)
    for (const child of children) {
      if (child.mimeType === GOOGLE_FOLDER_MIME) {
        if (EXCLUDED_FOLDER_NAMES.has(child.name.trim().toLowerCase())) continue
        await walk(child.id)
      } else if (child.mimeType === GOOGLE_DOC_MIME) {
        documents.push(child)
      }
    }
  }

  await walk(rootFolderId)
  return documents
}

async function moveToProcessed(auth: ReturnType<typeof getDriveAuth>, file: DriveFile): Promise<void> {
  const currentParents = (file.parents || []).filter((parentId) => parentId !== PROCESSED_FOLDER_ID)
  const params = new URLSearchParams({
    addParents: PROCESSED_FOLDER_ID,
    fields: 'id,parents',
  })
  if (currentParents.length) params.set('removeParents', currentParents.join(','))

  const authHeaders = await auth.getRequestHeaders()
  const headers = new Headers(authHeaders)
  headers.set('Accept', 'application/json')
  headers.set('Content-Type', 'application/json')
  const response = await fetch(`${DRIVE_API}/files/${encodeURIComponent(file.id)}?${params.toString()}`, {
    method: 'PATCH',
    headers,
    body: '{}',
    cache: 'no-store',
  })
  if (!response.ok) throw new Error(`drive_move_processed_http_${response.status}`)
}

async function exportGoogleDoc(auth: ReturnType<typeof getDriveAuth>, fileId: string): Promise<GoogleDocsTranscriptExtraction> {
  const authHeaders = await auth.getRequestHeaders()
  const headers = new Headers(authHeaders)
  const docsUrl = `${DOCS_API}/documents/${encodeURIComponent(fileId)}?includeTabsContent=true`
  const docsResponse = await fetch(docsUrl, { headers, cache: 'no-store' })
  if (docsResponse.ok) {
    const document = await docsResponse.json()
    const extraction = extractGoogleDocsTranscript(document)
    if (extraction.text.trim()) return extraction
  }

  const exportUrl = `${DRIVE_API}/files/${encodeURIComponent(fileId)}/export?mimeType=text%2Fplain`
  const exportResponse = await fetch(exportUrl, { headers, cache: 'no-store' })
  if (!exportResponse.ok) throw new Error(`drive_export_http_${exportResponse.status}`)
  return {
    text: await exportResponse.text(),
    extractionMode: 'google_docs_legacy_single_body_v1',
    sourceTabId: null,
    sourceTabTitle: null,
  }
}

type ResolvedDriveIdentity = RegistryStudent | SyntheticFixtureStudent

function buildPayload(
  file: DriveFile,
  transcript: string,
  triage: TriageResult,
  extraction: GoogleDocsTranscriptExtraction,
  ingestionMode = 'drive-reconciliation-cron-v2',
  syntheticStudent?: SyntheticFixtureStudent | null,
) {
  const student: ResolvedDriveIdentity | undefined = syntheticStudent || triage.student
  if (!student) throw new Error('identity_not_resolved')
  const sourceHash = sha256(transcript)
  const lessonId = `lesson_${sha256(`${student.studentId}|${file.id}`).slice(0, 16)}`
  const classDate = extractDate(file.name) || file.modifiedTime?.slice(0, 10)

  return {
    lessonId,
    studentId: student.studentId,
    studentEmail: student.canonicalEmail,
    studentName: student.studentName,
    teacherId: studentRegistry.teacher.teacherId,
    teacherName: studentRegistry.teacher.teacherName,
    program: 'Prime Digital Hub',
    classDate,
    transcriptId: file.id,
    transcript,
    source: 'google_meet' as const,
    recordedAt: file.modifiedTime || file.createdTime,
    // Transcript provenance never establishes attendance.
    // Attendance is reconciled independently from Google Meet participant data.
    attendanceStatus: 'unknown' as const,
    attendanceSource: undefined,
    metadata: {
      sourceFileId: file.id,
      sourceDocumentId: file.id,
      driveFolderId: GOOGLE_MEET_ROOT_FOLDER_ID,
      sourceName: file.name,
      sourceMimeType: file.mimeType,
      sourceUrl: file.webViewLink || null,
      sourceHash,
      driveModifiedTime: file.modifiedTime || null,
      driveCreatedTime: file.createdTime || null,
      ingestionMode,
      sourceExtractionMode: extraction.extractionMode,
      sourceTabId: extraction.sourceTabId,
      sourceTabTitle: extraction.sourceTabTitle,
      notesExcludedFromEvidence: extraction.extractionMode === 'google_docs_transcript_tab_v1',
      triageStatus: syntheticStudent ? 'synthetic_fixture' : triage.status,
      identityVerified: true,
      identityMatches: syntheticStudent ? [syntheticStudent.studentId] : triage.identityMatches,
      attendanceAuthority: 'not_established_by_transcript',
      ...(syntheticStudent ? syntheticFixtureProvenance() : {}),
    },
  }
}

function sanitizeError(error: unknown): string {
  if (error instanceof Error) return error.message.replace(/[^a-zA-Z0-9_ -]/g, '').slice(0, 80) || 'unknown_error'
  return 'unknown_error'
}

export type DriveTranscriptSourceQueueItem = {
  sourceFileId: string
  name: string
  modifiedAt: string | null
  createdAt: string | null
  sourceUrl: string | null
  state: 'not_ingested' | 'failed' | 'ingested'
  transcriptId: string | null
  latestRunId: string | null
  latestRunStatus: string | null
  studentEmail: string | null
  lessonId: string | null
}

export async function listDriveTranscriptSourceQueue(limit = 30): Promise<DriveTranscriptSourceQueueItem[]> {
  const auth = getDriveAuth()
  const files = await listDriveTranscriptsRecursively(auth, GOOGLE_MEET_ROOT_FOLDER_ID)
  const selected = files.slice(0, Math.min(Math.max(limit, 1), 100))
  if (!selected.length) return []

  const prisma = getPrismaClient()
  const existing = await prisma.transcript.findMany({
    where: { sourceFileId: { in: selected.map((file) => file.id) } },
    select: {
      id: true,
      sourceFileId: true,
      studentEmail: true,
      lessonId: true,
      pipelineRuns: {
        orderBy: { attemptNumber: 'desc' },
        take: 1,
        select: { id: true, status: true, resumePoint: true },
      },
    },
  })
  const existingBySource = new Map(existing.map((item) => [item.sourceFileId, item]))

  return selected.map((file) => {
    const transcript = existingBySource.get(file.id)
    const latestRun = transcript?.pipelineRuns[0]
    const disposition = resolveExistingDriveTranscriptDisposition({
      transcriptExists: Boolean(transcript),
      latestRunStatus: latestRun?.status,
      latestResumePoint: latestRun?.resumePoint,
    })
    const state: DriveTranscriptSourceQueueItem['state'] =
      disposition === 'retry_failed_run'
        ? 'failed'
        : disposition === 'skip_existing_run'
          ? 'ingested'
          : 'not_ingested'

    return {
      sourceFileId: file.id,
      name: file.name,
      modifiedAt: file.modifiedTime || null,
      createdAt: file.createdTime || null,
      sourceUrl: file.webViewLink || null,
      state,
      transcriptId: transcript?.id || null,
      latestRunId: latestRun?.id || null,
      latestRunStatus: latestRun?.status || null,
      studentEmail: transcript?.studentEmail || null,
      lessonId: transcript?.lessonId || null,
    }
  })
}

export async function prepareDriveTranscriptPayload(
  sourceFileId: string,
  options: { ingestionMode?: string } = {},
) {
  const normalizedSourceFileId = sourceFileId.trim()
  if (!normalizedSourceFileId) throw new Error('source_file_id_required')

  const auth = getDriveAuth()
  const files = await listDriveTranscriptsRecursively(auth, GOOGLE_MEET_ROOT_FOLDER_ID)
  const file = files.find((candidate) => candidate.id === normalizedSourceFileId)
  if (!file) throw new Error('drive_source_not_in_canonical_folder')

  const extraction = await exportGoogleDoc(auth, file.id)
  const transcript = extraction.text
  const ingestionMode = options.ingestionMode || 'manual-drive-source-v1'

  // EM-01 synthetic fixture: a marked source resolves ONLY to the synthetic
  // identity, and only in Preview through a manual ingestion mode. A marked
  // source that fails any fixture condition throws here and never falls
  // through to real-student classification. Unmarked sources are untouched.
  const syntheticStudent = resolveSyntheticFixtureIdentity({
    fileName: file.name,
    transcript,
    ingestionMode,
    realStudents: studentRegistry.students,
  })
  if (syntheticStudent) {
    return buildPayload(file, transcript, classifyTranscript(file, transcript), extraction, SYNTHETIC_INGESTION_MODE, syntheticStudent)
  }

  const triage = classifyTranscript(file, transcript)
  if (triage.status !== 'usable_transcript') {
    throw new Error(`drive_transcript_${triage.status}`)
  }

  return buildPayload(
    file,
    transcript,
    triage,
    extraction,
    ingestionMode,
  )
}

export async function reconcileDriveTranscripts(): Promise<ReconciliationResult> {
  const auth = getDriveAuth()
  const files = await listDriveTranscriptsRecursively(auth, GOOGLE_MEET_ROOT_FOLDER_ID)
  const prisma = getPrismaClient()
  const result: ReconciliationResult = {
    folderId: GOOGLE_MEET_ROOT_FOLDER_ID,
    scanned: files.length,
    alreadyIngested: 0,
    sourceReads: 0,
    submitted: 0,
    duplicates: 0,
    quarantined: 0,
  }

  for (const file of files) {
    const existing = await prisma.transcript.findUnique({
      where: { sourceFileId: file.id },
      select: { pipelineRuns: { orderBy: { attemptNumber: 'desc' }, take: 1, select: { status: true } } },
    })
    const latestAttempt = existing?.pipelineRuns[0]
    const disposition = resolveExistingDriveTranscriptDisposition({
      transcriptExists: Boolean(existing),
      latestRunStatus: latestAttempt?.status,
    })
    if (disposition === 'skip_existing_run') {
      result.alreadyIngested += 1
      continue
    }

    if (result.sourceReads >= MAX_SOURCE_READS_PER_RUN) break
    result.sourceReads += 1

    let extraction: GoogleDocsTranscriptExtraction
    try {
      extraction = await exportGoogleDoc(auth, file.id)
    } catch (error) {
      result.quarantined += 1
      console.warn(JSON.stringify({ event: 'drive_source_read_failed', fileRef: safeFileRef(file.id), error: sanitizeError(error) }))
      continue
    }

    const transcript = extraction.text
    const triage = classifyTranscript(file, transcript)
    if (triage.status !== 'usable_transcript') {
      result.quarantined += 1
      console.warn(JSON.stringify({ event: 'drive_transcript_quarantined', fileRef: safeFileRef(file.id), status: triage.status, matchCount: triage.identityMatches.length }))
      continue
    }

    const payload = buildPayload(file, transcript, triage, extraction)
    const ingestSecret = process.env.PRIME_PIPELINE_INGEST_SECRET
    if (!ingestSecret) throw new Error('ingest_secret_not_configured')

    const response = await fetch(INGEST_URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-prime-pipeline-secret': ingestSecret,
      },
      body: JSON.stringify(payload),
      cache: 'no-store',
    })

    if (!response.ok) throw new Error(`ingest_http_${response.status}`)
    const body = await response.json() as { duplicate?: boolean }
    if (body.duplicate) {
      result.duplicates += 1
      console.log(JSON.stringify({ event: 'drive_ingest_duplicate', fileRef: safeFileRef(file.id), sourceHash: payload.metadata.sourceHash.slice(0, 12) }))
    } else {
      result.submitted += 1
      console.log(JSON.stringify({ event: 'drive_ingest_accepted', fileRef: safeFileRef(file.id), sourceHash: payload.metadata.sourceHash.slice(0, 12) }))
      try {
        await moveToProcessed(auth, file)
        console.log(JSON.stringify({ event: 'drive_source_archived', fileRef: safeFileRef(file.id), destinationRef: safeFileRef(PROCESSED_FOLDER_ID) }))
      } catch (error) {
        console.warn(JSON.stringify({ event: 'drive_archive_failed', fileRef: safeFileRef(file.id), error: sanitizeError(error) }))
      }
    }
  }

  return result
}
