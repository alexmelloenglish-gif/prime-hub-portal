# PRIME instructions for GitHub Copilot

Follow root AGENTS.md before starting work. Read the current return point and the complete normative policy at docs/operations/PRIME_AGENT_EXECUTION_AND_PRESERVATION_POLICY.md.

Preserve every useful commit, PR delta, artifact, test, document and its provenance. Never treat a closed/unmerged PR as disposable. Work in an isolated branch from confirmed live main. Every CI result must be tied to the exact HEAD; QUEUED, IN_PROGRESS and absent checks are not success, and SKIPPED requires an expected documented condition. A new commit requires a new exact-HEAD read-back.

Update the single return point, Closure Ledger, active checklist and documentation index as applicable. Distinguish conversational human approval from formal GitHub review and from authorization to merge. Never merge automatically or perform Production/learner-data/database/Neon/migration/trigger/retry/unfreeze operations without the specific authorization and gates required by the canonical policy.

The canonical policy is the only normative source; this file is a pointer, not a second policy.
