export const PIPELINE_AUTOMATION_FROZEN = true

export const PIPELINE_FREEZE_CODE = 'PIPELINE_AUTOMATION_FROZEN'

export const PIPELINE_FREEZE_REASON =
  'Legacy transcript automation is frozen during the canonical dashboard repair. Historical runs are preserved; no new ingest, retry, or Drive reconciliation is allowed.'

export function pipelineFreezePayload(trigger: string) {
  return {
    ok: false,
    frozen: PIPELINE_AUTOMATION_FROZEN,
    code: PIPELINE_FREEZE_CODE,
    error: PIPELINE_FREEZE_REASON,
    trigger,
  }
}

export const MANUAL_LEARNING_MACHINE_PREVIEW_ONLY_CODE = 'MANUAL_LEARNING_MACHINE_PREVIEW_ONLY'

export const MANUAL_LEARNING_MACHINE_PREVIEW_ONLY_REASON =
  'Manual Learning Machine execution is restricted to the isolated Vercel Preview environment. Production manual execution is blocked while automatic ingestion remains frozen.'

export function isManualLearningMachineAllowedInCurrentEnvironment() {
  return process.env.VERCEL_ENV === 'preview'
}

export function manualLearningMachinePreviewOnlyPayload(trigger: string) {
  return {
    ok: false,
    frozen: PIPELINE_AUTOMATION_FROZEN,
    code: MANUAL_LEARNING_MACHINE_PREVIEW_ONLY_CODE,
    error: MANUAL_LEARNING_MACHINE_PREVIEW_ONLY_REASON,
    trigger,
  }
}
