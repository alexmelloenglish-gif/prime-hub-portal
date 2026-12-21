# PRIME Family Journey Projection & Awareness Contract v1.0

**Status:** PROPOSED PRODUCT / ARCHITECTURE CONTRACT — 2026-12-21
**Scope:** first-class family-facing learning-journey projection and responsible parent-awareness workflow for minors.
**Authority boundary:** canonical pedagogical records remain governed by existing Teacher Authority and canonicalization contracts. This contract does not grant parents pedagogical validation authority.

## 1. Product decision

The Family Journey is a first-class projection of canonical learning history, not an improvised export and not a replacement for the complete Student Learning Portfolio.

PRIME maintains three distinct audience projections:
- **Teacher Operational Projection:** what the teacher needs to inspect, interpret and decide.
- **Learner Awareness Projection:** what the learner can notice about their own experience, learning and next attempt.
- **Family Journey Projection:** what the responsible family should understand about the learner's direction, journey, evidence and next steps.

These projections may derive from overlapping canonical evidence but have different audiences, purposes, language, detail and actions. They must not be collapsed into one generic dashboard or report.

## 2. Family Journey information architecture

The reference semantic order is:

1. **WHERE WE'RE GOING** — meaningful learning purpose and current direction.
2. **THE JOURNEY SO FAR** — connected, chronological account of meaningful learning experiences.
3. **WHAT THE EVIDENCE SHOWS** — dated examples, context, support and limitations.
4. **WHAT THE LEARNER CAN NOTICE** — learner-facing reflection prompts or learner statements only when actually elicited/recorded.
5. **WHERE WE WALK NEXT** — teacher-owned next opportunities and relevant family participation.

This is a semantic contract, not a fixed visual template. A projection may be shorter or longer according to evidence and cycle scope. It must not manufacture content to fill a section. A five-lesson cycle may justify a polished family export; an ordinary lesson does not automatically justify another notification or PDF.

## 3. Source and authority rules

- Inputs must be authorized canonical learning records, confirmed Class Reports, cumulative memory and teacher-approved interpretation/next action.
- A Family Journey is a projection. It does not create, validate, amend or canonicalize pedagogical state.
- The teacher remains the pedagogical owner. Parent acknowledgement, silence, feedback or non-response cannot approve, veto, delay or reverse a Class Report, Portfolio update or canonical learning state.
- Family feedback is retained as family feedback, not silently converted into teacher judgment or learner evidence.
- For minors, delivery and viewing must be bound to the authorized responsible adult and the relevant learner relationship. Apply least privilege; do not expose another learner's information or internal teacher-only material.
- Preserve provenance internally. Family-facing copy must use understandable language and must not expose provider, workflow, authority or machine implementation vocabulary.

## 4. Evidence and narrative fidelity

The projection must distinguish observed fact, supported interpretation, unknown/not recorded and teacher decision. It must preserve relevant dates, task purpose, context, support and uncertainty.

Absence of a correction entry is not evidence of accuracy, mastery or independence. Support level is a condition of the attempt, not a universal progress score. Progress is multidimensional; a single event cannot prove mastery, transfer or durable retention without appropriate longitudinal evidence.

The Family Journey may connect episodes into a truthful narrative, but may not turn a narrative arc into a fabricated linear progression. The complete Portfolio and Class Reports remain the detailed evidence archive; the Family Journey is the audience-specific interpretation layer.

## 5. Projection is not communication

Every confirmed class continues through the authorized product path: Class Report → Portfolio update → canonical reconciliation → dashboard projection, subject to existing publication and authority gates.

Communication is a separate decision. An ordinary lesson may update the dashboard silently. A family communication candidate may be raised for a teacher-reviewed meaningful movement, sustained concern, milestone, cycle completion, material change, or parent action needed. The candidate is not itself permission to send.

Only after teacher confirmation may PRIME send a parent notification or export through an authorized channel. A five-lesson Family Journey export is a valid cycle-level communication candidate. Do not automatically export the full dashboard after every class.

## 6. Awareness lifecycle and semantics

Information existing, being accessible, being delivered, being viewed and being acknowledged are different facts. PRIME must never infer a later state from an earlier one.

Suggested lifecycle:

```text
CANONICAL_UPDATE
  → FAMILY_PROJECTION_GENERATED
  → DASHBOARD_AVAILABLE
  → COMMUNICATION_CANDIDATE (only when significance rules warrant)
  → TEACHER_CONFIRMED
  → NOTIFICATION_SENT
  → DELIVERED (only with channel delivery evidence)
  → VIEWED (only with an authenticated view/open event)
  → PARENT_AWARE (derived only from the defined awareness evidence)
  → ACKNOWLEDGED (optional; only when acknowledgement is requested and received)
  → FAMILY_FEEDBACK_RECEIVED (optional, separate event)
```

Minimum distinctions:
- `AVAILABLE`: the authorized projection is accessible to the authorized family account.
- `SENT`: the communication provider accepted the send request; this is not proof of delivery.
- `DELIVERED`: the channel returned delivery evidence; this is not proof the parent read or understood it.
- `VIEWED`: an authenticated authorized adult opened the relevant projection or notification destination. A delivery pixel or email-open heuristic alone is insufficient to claim understanding.
- `PARENT_AWARE`: a bounded operational state meaning the intended adult has accessed the meaningful update (or has explicitly confirmed awareness through an approved channel). It does not claim comprehension, agreement or pedagogical validation.
- `ACKNOWLEDGED`: an optional response explicitly requested for a defined reason. It is not a mandatory approval gate.
- `FEEDBACK_RECEIVED`: parent-provided information, stored and attributed as such; it does not alter canonical learning state automatically.

If an update is not viewed within a configured, reasonable period, surface **Family Awareness Pending — meaningful learning update not yet viewed** to the teacher. The teacher chooses whether and how to follow up (for example, WhatsApp, email, PDF or a conversation). Parent silence must not block canonical truth or be treated as refusal.

## 7. Notification restraint and safeguarding

- No notification for every ordinary lesson by default.
- No repeated or punitive reminders. Use bounded, configurable follow-up with quiet periods and deduplication.
- Record only the minimum communication metadata needed for accountability: projection/version/hash, intended authorized recipient, channel, teacher authorization, send/delivery result, view event, optional acknowledgement and feedback references/timestamps.
- Do not build invasive parent surveillance. Do not infer attention from time-on-page, tracking pixels or background loads. A view event means access occurred, not that every detail was read or understood.
- Respect guardian authorization, contact preferences, privacy, retention and applicable child-data requirements. Do not send sensitive educational details to an unverified address or number.
- Failure to deliver is an operational communication issue, not a failure of canonicalization and not a reason to roll back the learning record.

## 8. Reproducibility and portability — Gustavo Golden Witness

Gustavo's five-lesson Family Journey artifact is the reference semantic witness for this projection type. It is a manually produced reference, not proof that the machine can reproduce it.

A separate executor must receive only the authorized canonical Gustavo input, this contract and the applicable source evidence — not the reference prose as a hidden prompt or answer. It must produce an equivalent projection that preserves:
- the five-part semantic architecture;
- the same truthful chronology and meaningful connections;
- evidence boundaries, support conditions and uncertainty;
- teacher authority and learner/family audience separation;
- understandable direction and next action.

Equivalent means semantic and pedagogical fidelity, not identical wording, page layout or visual styling. Evaluate with a rubric and blinded comparison where practical. The reference artifact may be used as the scoring target after the independent output is generated, not as hidden input.

## 9. Acceptance tests

1. Parent projection is generated only from authorized canonical inputs and is versioned/provenance-linked.
2. It preserves the five semantic sections without inventing missing content.
3. It does not alter canonical state or Teacher Authority.
4. An ordinary class can update the dashboard without triggering family communication.
5. A meaningful update can create a communication candidate, but sending requires teacher confirmation.
6. `AVAILABLE`, `SENT`, `DELIVERED`, `VIEWED`, `PARENT_AWARE`, `ACKNOWLEDGED` and `FEEDBACK_RECEIVED` are not conflated.
7. Parent silence or non-acknowledgement never blocks or invalidates canonical learning updates.
8. Unviewed meaningful updates can surface a bounded teacher follow-up task.
9. The authorized parent sees only the relevant learner/family projection.
10. An independent executor can reproduce the semantic meaning of Gustavo's Golden Witness from canonical inputs and this contract alone.

## 10. Implementation status boundary

This document defines the required product and workflow semantics. It does not assert that the current application has a Family Journey projection type, parent-awareness event store, authenticated view tracking, notification integration, teacher follow-up queue or independent-executor portability test. Each must be verified and implemented separately. Do not activate production notifications or alter automation freeze as part of adopting this contract.

## 11. Compatibility with the existing supervised Portfolio implementation

PR #62 (`Portfolio: supervised family editions for all active learners`) was merged on 2026-09-26 as merge commit `e6ddd7b10d7702720b2d5dbd5b629a5d6ac1bd12`. It established a deterministic family Portfolio presentation layer with nineteen sections, four normalized labels (`Strong / Improving / Needs Focus / Not Assessed`), preservation of represented Class Reports, and a drift/supervision gate. This is real prior implementation and must not be discarded or rebuilt from zero.

This contract adds a distinct **Family Journey Projection** and awareness/communication lifecycle. It does not silently rewrite the existing nineteen-section Portfolio, erase its evidence archive, or assume PR #62's current generator already implements the five-part journey or parent-awareness states. The older four-label normalization remains part of that legacy Portfolio contract until a separately reviewed compatibility change is made; those labels must not be reused as the default narrative structure of the new Family Journey.

Implementation must inspect PR #62's merged generator, tests and current-main call sites; reuse compatible provenance, supervision and history-preservation logic; then add the new projection as a separate versioned output. Any eventual replacement or migration must preserve historical editions and have explicit regression tests.

## 12. Governing contract relationship

The Unified Lesson & Portfolio Contract vNext recorded on `main` on 21 December 2026 is the current owner-directed semantic freeze and governs shared domain semantics. It is a later, independently established mainline contract that incorporates relevant September architecture and subsequent product requirements; its status does not depend on merging PR #42. PR #42 (`architecture/unified-lesson-portfolio-vnext-2026-09-20`) remains closed and unmerged, preserving the earlier 20 September contract, awareness handoff, Gustavo Golden-Witness comparison and machine-result records as historical provenance. Do not merge that branch wholesale because it also contains obsolete UI/runtime edits. This Family Journey contract supplies audience-specific projection and awareness detail under the 21 December mainline Unified vNext semantic baseline. The semantic freeze does not certify implementation or runtime behavior, and nothing here independently authorizes production communication or automation activation.