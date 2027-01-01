/**
 * EM-01 synthetic test fixture — Preview-only identity for the manual
 * Learning Machine Process button.
 *
 * This module is the ONLY path that can resolve the synthetic identity
 * `PRIME-SYNTHETIC-EM01`. It is deliberately separate from the canonical
 * student registry (`data/students/student-core-registry.json`): no real
 * student identity is added, reused, or weakened here.
 *
 * Acceptance requires ALL of the following (fail-closed):
 *  1. `VERCEL_ENV === 'preview'` (Production/development/undefined reject);
 *  2. a manual ingestion mode (`manual-drive-source-v1` or
 *     `manual-synthetic-fixture-v1`) — automatic/cron/retry modes reject;
 *  3. the fixture marker inside the transcript body;
 *  4. the source-name marker in the Drive file name;
 *  5. no reference to any real student (name or email) in the transcript.
 *
 * A source WITHOUT the marker returns `null` and follows the unchanged
 * real-student classification path. A source WITH the marker but failing
 * any condition throws — it never falls through to real classification.
 */

export const SYNTHETIC_FIXTURE_MARKER = '[PRIME EM-01 — SYNTHETIC TEST — NOT A REAL STUDENT]'
export const SYNTHETIC_SOURCE_NAME_MARKER = 'PRIME EM-01 SYNTHETIC'
export const SYNTHETIC_STUDENT_ID = 'PRIME-SYNTHETIC-EM01'
export const SYNTHETIC_STUDENT_NAME = 'Synthetic Student EM-01'
export const SYNTHETIC_STUDENT_EMAIL = 'prime-synthetic-em01@synthetic.invalid'
export const SYNTHETIC_INGESTION_MODE = 'manual-synthetic-fixture-v1'

export const SYNTHETIC_MANUAL_INGESTION_MODES = [
  'manual-drive-source-v1',
  SYNTHETIC_INGESTION_MODE,
] as const

export type SyntheticFixtureStudent = {
  studentId: string
  studentName: string
  canonicalEmail: string
  emailAliases: string[]
}

export const SYNTHETIC_FIXTURE_STUDENT: SyntheticFixtureStudent = {
  studentId: SYNTHETIC_STUDENT_ID,
  studentName: SYNTHETIC_STUDENT_NAME,
  canonicalEmail: SYNTHETIC_STUDENT_EMAIL,
  emailAliases: [SYNTHETIC_STUDENT_EMAIL],
}

export type RegistryIdentityLike = {
  studentId: string
  studentName: string
  canonicalEmail: string
  emailAliases?: string[]
}

export function isPreviewEnvironment(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.VERCEL_ENV === 'preview'
}

export function hasSyntheticFixtureMarker(transcript: string): boolean {
  return transcript.includes(SYNTHETIC_FIXTURE_MARKER)
}

function normalizeMarkerText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u2010-\u2015\u2212-]/g, ' ')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

export function isSyntheticSourceName(fileName: string): boolean {
  return normalizeMarkerText(fileName).includes(normalizeMarkerText(SYNTHETIC_SOURCE_NAME_MARKER))
}

export function transcriptReferencesRealStudent(
  transcript: string,
  realStudents: RegistryIdentityLike[],
): boolean {
  const haystack = normalizeMarkerText(transcript)
  return realStudents.some((student) => {
    const identifiers = [
      student.studentName,
      student.canonicalEmail,
      ...(student.emailAliases || []),
    ]
    return identifiers.some((identifier) => {
      const needle = normalizeMarkerText(identifier)
      return needle.length >= 4 && haystack.includes(needle)
    })
  })
}

export function isSyntheticStudentId(studentId: string | undefined | null): boolean {
  return studentId === SYNTHETIC_STUDENT_ID
}

export type ResolveSyntheticFixtureInput = {
  fileName: string
  transcript: string
  ingestionMode?: string
  env?: NodeJS.ProcessEnv
  realStudents: RegistryIdentityLike[]
}

/**
 * Returns the synthetic fixture student when the source is a valid EM-01
 * synthetic fixture in Preview, `null` when the source carries no fixture
 * marker (normal real-student path), and throws a `synthetic_fixture_*`
 * error when the marker is present but any safety condition fails.
 */
export function resolveSyntheticFixtureIdentity(
  input: ResolveSyntheticFixtureInput,
): SyntheticFixtureStudent | null {
  if (!hasSyntheticFixtureMarker(input.transcript)) return null

  if (!isPreviewEnvironment(input.env)) {
    throw new Error('synthetic_fixture_preview_only')
  }

  const ingestionMode = input.ingestionMode?.trim() || ''
  if (!(SYNTHETIC_MANUAL_INGESTION_MODES as readonly string[]).includes(ingestionMode)) {
    throw new Error('synthetic_fixture_manual_only')
  }

  if (!isSyntheticSourceName(input.fileName)) {
    throw new Error('synthetic_fixture_source_name_mismatch')
  }

  if (transcriptReferencesRealStudent(input.transcript, input.realStudents)) {
    throw new Error('synthetic_fixture_real_student_reference')
  }

  return SYNTHETIC_FIXTURE_STUDENT
}

export function syntheticFixtureProvenance() {
  return {
    identityKind: 'synthetic_fixture' as const,
    syntheticFixture: true,
    syntheticStudentId: SYNTHETIC_STUDENT_ID,
    syntheticFixtureMarker: SYNTHETIC_FIXTURE_MARKER,
  }
}
