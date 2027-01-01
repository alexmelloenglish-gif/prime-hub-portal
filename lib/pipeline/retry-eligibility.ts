export type ExistingDriveTranscriptDisposition =
  | 'process_new_source'
  | 'retry_failed_run'
  | 'process_orphaned_transcript'
  | 'skip_existing_run'

export function resolveExistingDriveTranscriptDisposition(input: {
  transcriptExists: boolean
  latestRunStatus?: string | null
  latestResumePoint?: string | null
}): ExistingDriveTranscriptDisposition {
  if (!input.transcriptExists) return 'process_new_source'
  if (!input.latestRunStatus) return 'process_orphaned_transcript'
  if (input.latestRunStatus === 'failed') return 'retry_failed_run'
  // A quality-gate stop at draft_generation keeps a persisted Prompt 1 artifact
  // that can be resumed without regenerating Prompt 1; surface it as retryable.
  if (input.latestRunStatus === 'not_proven' && input.latestResumePoint === 'draft_generation') {
    return 'retry_failed_run'
  }
  return 'skip_existing_run'
}
