# PRIME repository instructions — Claude Code

Before any task, read the root AGENTS.md. It directs you to the current single return point, the mandatory PRIME execution/preservation policy, the active audit queue, the documentation index, the Closure Ledger, and the task-specific checklist.

Do not act from chat memory or historical snippets alone. Verify the live branch, base SHA, HEAD, PR state, checks and deployment. Preserve every useful delta and its provenance. Never treat QUEUED/IN_PROGRESS or missing checks as success; any new commit requires exact-HEAD read-back. Do not merge automatically. Do not perform Production writes, migrations, triggers, retries, learner-data changes or unfreeze without specific owner authorization and required gates.

The single normative policy is docs/operations/PRIME_AGENT_EXECUTION_AND_PRESERVATION_POLICY.md. This file is only an entry-point pointer; do not create a parallel policy here.
