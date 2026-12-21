# PRIME Unified Lesson & Portfolio Contract vNext

> **PROVENANCE AND STATUS CLARIFICATION — 21 DECEMBER 2026:** This contract was independently recorded on `main` on 21 December 2026 as the current Unified Lesson & Portfolio vNext semantic baseline, with status `OWNER-DIRECTED SEMANTIC FREEZE`. It is not merely a historical branch artifact, and its authority on `main` does not depend on merging PR #42. It is a later, independently established mainline contract that explicitly incorporates and consolidates relevant September 2026 presentation audits, Class Report v1.1 and Portfolio v1.2 requirements, P0 truth/provenance findings, the Gustavo historical reference case, and the Family Journey / Awareness requirements. PR #42 (`architecture/unified-lesson-portfolio-vnext-2026-09-20`) remains a separate, closed, unmerged historical branch containing the earlier 20 September contract, awareness handoff, Golden-Witness comparison and machine-result records for Gustavo, Eduarda and Louise. Preserve those artifacts as provenance and do **not** merge the branch wholesale because it also contains obsolete UI/runtime edits. The December mainline freeze is a semantic decision, not proof that every code path, dashboard, migration, production runtime or learner projection already conforms; those remain separate implementation and verification obligations.


**Date:** 21 December 2026  
**Classification:** CANONICAL PRODUCT / DOMAIN SEMANTICS  
**Decision status:** OWNER-DIRECTED SEMANTIC FREEZE — implementation and runtime enforcement remain separate proof obligations.  
**Authority:** subordinate to the PRIME System Governance Canon and PRIME Learning Machine Canon; governs the versioned Class Report, Portfolio and audience-projection contracts below them.

## 0. Purpose and scope

This contract unifies the semantic rules for lesson identity, source authority, evidence, applicability, teacher review, canonical state, Class Reports, Portfolio memory, publication, communication and audience awareness. It incorporates the September 2026 presentation audits, the existing Class Report v1.1 and Portfolio v1.2 requirements, the P0 truth/provenance findings, the Gustavo historical reference case and the Family Journey / Awareness requirements discovered on 21 December 2026.

It is a domain and product contract, not a declaration that all required behavior is already implemented. Code, database schema, UI, prompts, integrations, production data and automation must be reconciled against it in later, separately verified changes.

### 0.1 Governing hierarchy

1. PRIME System Governance Canon.
2. PRIME Learning Machine Canon.
3. This Unified Lesson & Portfolio Contract vNext.
4. Audience-specific presentation contracts (Class Report, complete Portfolio, Teacher Operational, Learner Awareness, Family Journey).
5. Prompts, schemas, services, APIs, projections, UI and automation.

Where older presentation contracts conflict with this unified contract, this contract governs the semantic requirement while preserving compatible historical structures and records. No older artifact is silently rewritten. Any schema, template or implementation migration must be versioned and tested.

### 0.2 Non-goals

- This contract does not authorize production database writes, migrations, deployment, notification sending or automation activation.
- It does not replace the complete Portfolio with a short family report.
- It does not make parents pedagogical validators.
- It does not infer learning state from attendance, counts, task completion, labels, a single correction or a generated narrative.
- It does not require every lesson to create a state transition, a new bank item, a notification or a milestone.
- It does not certify Gustavo's manual reference artifact as machine-reproducible.

## 1. Product invariants

1. **Portfolio = complete confirmed lesson archive + cumulative learning memory.**
2. A Class Report is a versioned, source-linked account of one confirmed learning interaction; it is not the canonical source of pedagogical authority.
3. Evidence, interpretation, learner-state decision, canonicalization, projection, publication, communication and awareness are separate concepts and transitions.
4. AI may extract, organize and propose. The teacher remains the pedagogical authority for interpretation and pedagogical decisions.
5. A lesson can contribute meaningfully without changing learner state, adding vocabulary, recording a correction or reducing support.
6. The system preserves the learning journey, not only state changes.
7. One authorized learning history may produce multiple audience-specific projections, each with its own purpose, language, detail and permissions.
8. Information existing, being accessible, being published, being delivered, being viewed and being understood are not equivalent.
9. Missing information remains missing. Unknown is not false, zero, failure, regression or permission to infer.
10. Complexity belongs underneath; the learner, teacher and family surfaces must remain human-readable.

## 2. Identity, relationships and access authority

### 2.1 Canonical identity chain

Every lesson, evidence item, decision, canonical record and projection must resolve to one canonical learner identity and one authorized tenant/institution/program context.

```text
Authenticated Account
  → active, authorized AccountLearnerRelation
  → canonical studentId
  → learner-scoped canonical records
  → authorized audience projection
  → rendered surface
```

- `studentId` is the canonical learner key after authorization.
- Email is an account/contact attribute. It must not silently replace `studentId` or select a different learner downstream.
- A guardian/responsible adult relation grants only the explicitly authorized access scope. It does not make the adult the learner and does not grant pedagogical authority.
- A `LEARNER_SELF` relation may bind the learner's own authenticated account to the learner.
- An `AUTHORIZED_ACCESS` relation may bind a responsible adult to the learner while keeping `learnerEmail` distinct from `accountContactEmail`.
- Guardian name/email and relationship must never be inferred from display names, matching surnames, shared addresses or conversational context.

### 2.2 Fail-closed rules

Access must fail closed for absent, revoked, expired, ambiguous or out-of-scope relations; unknown learner IDs; tenant mismatch; and unresolved authorization. A legacy profile, repository snapshot, email match, Firestore key or Portfolio record may enrich an already authorized learner only under an explicit source policy. It must not choose the learner or override canonical identity.

### 2.3 Audience authorization

- Learner: only their own authorized learner-facing projections.
- Teacher: only assigned/authorized learners and teacher-only records within scope.
- Parent/responsible adult: only the linked minor's family-authorized projection and permitted supporting artifacts.
- Admin/coordinator: only authorized tenant/institution scope.
- AI/service actor: minimum necessary authorized inputs and service-mediated proposals; never direct authority over protected transitions.
- Browser/client: read authorized projections; no client-side authority or direct canonical mutation.

Authorization is enforced server-side on every read and write. A valid session alone does not establish access to every learner.

## 3. Source identity, provenance and source resolution

### 3.1 Source record

Every source artifact must preserve, when available:

- stable `sourceId` / source-system reference;
- source type and source system;
- tenant/program/learner binding and the evidence supporting that binding;
- original artifact reference and content hash;
- created/observed timestamp and effective lesson date/time, kept distinct;
- acquisition method and acquisition timestamp;
- source quality, transformations and known limitations;
- transcript/document version and relevant span or locator;
- authorization basis and access scope.

Do not fabricate source IDs, timestamps, attendance, speaker identity, lesson identity or source quality. Use an explicit unknown/not-recorded state where unavailable.

### 3.2 Deterministic source policy

Source selection must be deterministic and independent of environment accidents. A source outage must not silently cause another data source to become apparent canonical truth.

An explicitly authorized continuity snapshot may be used only when its policy, version, learner binding, provenance and fallback reason are recorded. The projection must distinguish normal canonical source use from continuity-snapshot use. A fallback does not become canonical merely because it rendered successfully.

### 3.3 Evidence lineage envelope

Every material projected claim must be traceable, directly or through a governed reference, to:

```text
tenantId / institutionId
studentId
lessonId or longitudinal scope
source record ID + source system + source hash/reference
createdAt + effectiveAt
semantic type
review / validation status
actor and decision reference when authority is claimed
temporal layer
canonical record ID + version + hash, where applicable
projection type + version + hash
```

Human-readable evidence strings alone are not sufficient provenance for a claim labelled teacher-validated.

## 4. Lesson identity, lifecycle and idempotency

### 4.1 Lesson identity

`lessonId` is the stable identity of the learning interaction. It is not interchangeable with `transcriptId`, `sourceId`, `pipelineRunId`, `reportId`, attendance row ID or projection ID. Those records refer to or project the lesson; they do not redefine it.

One real lesson must produce at most one canonical lesson identity within its tenant/program scope. Multiple transcripts or processing attempts may refer to the same lesson. A report version is not a new lesson.

### 4.2 Deduplication

- Deduplicate lesson/report/attendance history by stable `lessonId` and governed source identity, not by presentation IDs.
- A single lesson must not appear twice because a repository report ID differs from a pipeline lesson ID.
- Attendance is a lesson-scoped fact and must not be duplicated by merging different attendance/report identifiers.
- Reprocessing the same source/lesson is idempotent for the same operation and version.
- A materially new source version or teacher-authorized correction creates a new attempt or version with explicit lineage; it does not overwrite or duplicate the original lesson.

### 4.3 Processing lifecycle is not pedagogical state

Pipeline/run states (queued, processing, failed, completed, retrying, blocked) describe processing. They do not mean the learner succeeded, failed, improved or regressed.

## 5. Learning event and multidimensional evidence model

### 5.1 Event before label

Record the learning event at the level supported by the source before deriving a category, status, insight or longitudinal interpretation. Preserve the event even when no stable-skill classification or learner-state change is justified.

An event may describe one or more dimensions:

- meaning and communicative purpose;
- language use and personal expression;
- language form, grammar and retrieval;
- vocabulary and lexical choice;
- listening, reading, speaking, writing or interaction performance;
- task performance and task conditions;
- access to and participation in another subject through the programme language;
- subject-content understanding, recall or retention, when separately evidenced;
- noticing, feedback response, adjustment and self-correction;
- support, scaffolding, cues, models and reconstruction;
- return, maintenance, rehearsal, connection, extension or application across time;
- learner reflection/self-perception, when actually elicited;
- teacher interpretation, decision and next opportunity.

These are dimensions of evidence, not mandatory score categories or a fixed learner taxonomy. One event may carry multiple dimensions. Evidence for one dimension does not automatically prove another.

### 5.2 Event-level fields

Where the source supports them, retain:

- task/activity and its purpose;
- target domain: language, subject/content, task performance or combined;
- what the learner was asked to do and the opportunity actually provided;
- observed learner response or production;
- first attempt and subsequent attempt(s);
- prompt, cue, feedback, model or scaffold before each response;
- what changed and when;
- whether the learner initiated the adjustment or followed a model;
- support condition for this event;
- elapsed time and previous documented encounters relevant to comparison;
- material/task differences that constrain comparison;
- observer/source and evidence locator;
- uncertainty, missing context and next verification.

Do not infer a thought process, motivation, confidence, personality or independent skill from an outcome that does not establish it.

### 5.3 Error, correction and noticing

An error is evidence of an attempt and may create an opportunity for noticing, retrieval or adjustment. It does not guarantee learning or future non-recurrence.

Preserve the sequence when known:

```text
initial attempt
  → opportunity / prompt / cue / model
  → learner adjustment (if observed)
  → subsequent use (if observed)
```

Do not label a prompted reconstruction as spontaneous self-correction. A later correct answer does not by itself prove mastery, generalization or durable retention.

### 5.4 Absence and non-observation

`No specific correction was recorded` means only that the source record contains no specific correction entry. It does not mean no error occurred, the learner was accurate, the task was independent, mastery was demonstrated or the learner did not need support.

Distinguish at least:

- `NOT_RECORDED`: the source did not record the item;
- `NOT_TESTED`: the relevant opportunity did not occur or was not observed;
- `UNKNOWN`: the available evidence cannot determine it;
- `NOT_APPLICABLE`: the field does not apply to this event;
- explicit observed absence: only when the source supports that observation.

Do not collapse these into null, false, zero, failed, unchanged or a deficit label.

## 6. Applicability, comparison and longitudinal interpretation

### 6.1 Purpose/opportunity rule

Before comparing two events or making a longitudinal claim, evaluate:

1. whether the target is the same or meaningfully related;
2. the purpose of each task (ongoing language development, personal communication, school support, exam preparation, content learning or another stated purpose);
3. whether the learner had a genuine opportunity to demonstrate the target;
4. task demands, materials, language of instruction and response mode;
5. prior encounters and documented opportunities for practice/use;
6. elapsed time;
7. support, cues, feedback, models and scaffolding;
8. differences that limit comparability;
9. whether the claim concerns language, subject knowledge, task performance or a combination;
10. missing information and the next verification needed.

If comparability is insufficient, report the events separately or bound the comparison. Do not force a trend.

### 6.2 Progress is multidimensional

Progress is not defined as needing less help across similar activities. Reduced support may be evidence of development under genuinely comparable conditions, but progress may also include:

- attempting more complex language and temporarily needing more support;
- maintaining and continuing to use a known form;
- retrieving something after an interval;
- applying familiar language in a new context;
- noticing and adjusting one's own response;
- reconnecting earlier knowledge with a new purpose;
- participating in a meaningful task through English with scaffolding;
- consolidating, revisiting or extending a learning resource;
- sustaining a capability without a new status label.

No single event or support level establishes global mastery, transfer, forgetting, regression or CEFR movement.

### 6.3 Language and subject learning

Keep distinct:

- language use/appropriation;
- access to and participation in a task through language;
- understanding or retention of the subject content.

They may coexist in one lesson, but evidence for one does not automatically establish the others. A scaffolded Science task can be a meaningful use of English and a valid participation event even when independent long-term Science recall is not demonstrated. Conversely, exposure or attendance alone does not prove access or understanding.

## 7. Evidence, applicability, review and authority states

Do not implement one overloaded `status` field for all lifecycle dimensions. The following state families are separate and must not be inferred from one another.

| State family | Example values | What it means | What it does not mean |
|---|---|---|---|
| Source acquisition | discovered, acquired, unavailable, invalid | Source retrieval and integrity | Learner success or evidence validity |
| Processing | queued, processing, completed, failed, blocked, retrying | Machine execution | Teacher review or publication |
| Evidence | candidate, supported, bounded, rejected, not-tested | Evidence quality/scope under its rules | Pedagogical decision |
| Applicability | applicable, partially-applicable, not-applicable, unknown | Whether comparison/rule applies to this event | Validation or learner level |
| Teacher review | pending, accepted, edited, bounded, rejected, clarification-required | Human decision on a defined proposal/scope | Canonical persistence unless separately completed |
| Canonical record | absent, created, superseded | Durable authorized record/version | Publication or family awareness |
| Projection | requested, generated, verified, failed, superseded | Derived read-model artifact | Canonical authority |
| Publication | unpublished, approved-for-publication, published, withdrawn | Authorized visibility state | Communication or view |
| Communication | candidate, teacher-confirmed, sent, delivered, failed, cancelled | Outbound communication workflow | Parent awareness or comprehension |
| Awareness | available, viewed, parent-aware, acknowledged, feedback-received | Recipient access/explicit awareness evidence | Pedagogical validation or agreement |

Each state transition must record actor/service, timestamp, scope, source/reference, prior state, resulting state, reason and version where relevant. Protected transitions are append-only or versioned; do not silently overwrite history.

## 8. Teacher review and pedagogical authority

- AI-generated evidence, signals, insights, report text, next actions and state-change proposals remain proposals until the required human review is completed.
- Teacher review must identify the reviewer, role, decision scope, decision timestamp, evidence/source references and any edits or bounds.
- Permitted decisions include accept, edit, bound, reject or request clarification, within the defined scope.
- A lesson-level review is not automatically longitudinal approval.
- A Teacher Decision is not itself a Canonical Learning Record.
- A Canonical Learning Record is not itself a verified downstream projection.
- Passive acceptance, timeout, parent acknowledgement or automated behavior cannot substitute for explicit teacher authority.
- Parent feedback and learner self-perception are separately attributed records. Neither silently mutates canonical pedagogical state.

## 9. Canonicalization, versioning and immutable history

Use the existing governed sequence and gates:

```text
authorized source + learner/lesson identity
  → evidence candidates
  → teacher review / decision
  → canonical learning record
  → independent verification
  → versioned projection
  → authorized publication
```

Canonical records are immutable versions. A new decision creates a new version and explicit supersession lineage; it does not edit the previous record in place. Preserve:

- `canonicalRecordId`, `studentId`, `lessonId` or longitudinal scope;
- canonical version and deterministic content hash;
- source references and hashes;
- proposal/review references;
- teacher decision ID, reviewer identity/role, authority scope and timestamp;
- payload and evidence boundaries;
- superseded record reference, where applicable.

Projection generation must bind to the exact canonical record ID/version/hash, projection type/version/hash and source references. Independent read-back must verify the stored projection against the deterministic expected output. A successful write response alone is not read-back proof.

Wrong base version, identity mismatch, missing authority, duplicate operation or hash mismatch must fail safely. Reprocessing must not create duplicate canonical records, reports, attendance or memory entries.

## 10. Class Report contract

A Class Report is the human-readable, versioned account of one confirmed lesson. It preserves the lesson contribution even if no state changes.

### 10.1 Semantic obligations

Every complete teacher/audit record accounts for:

1. lesson identity/date, attendance authority and source references;
2. task, purpose, language/content and materials where known;
3. observable evidence separated from teacher interpretation;
4. language attempts, feedback, cues, models and adjustments when relevant;
5. vocabulary with context and whether it was learner-produced or a practice model;
6. grammar/form evidence kept semantically distinct from generic highlights;
7. support and task conditions, including unknown/not-recorded;
8. teacher interpretation and pedagogical direction;
9. next action or verification, if authorized and useful;
10. evidence boundaries, missing information and unverified claims.

These obligations may be grouped into natural prose; they do not require ten equally weighted visible sections.

### 10.2 Learner/family narrative sequence

Use the stable semantic order:

1. **Our lesson** — identity and purpose.
2. **What we worked on** — task and connection to prior learning, if known.
3. **What we noticed** — source-grounded events and bounded interpretation.
4. **Language to use again** — useful words, patterns and adjustments.
5. **What comes next** — a manageable, authorized action and reason.

Age-appropriate headings may differ while preserving the semantic order. Boundaries must appear beside the claims they qualify.

### 10.3 Class Report acceptance

- Every material claim has source lineage and an appropriate authority state.
- A meaningful event remains visible without a state delta or new bank item.
- Observation, interpretation, modelled practice and subject-content claims are distinct.
- Attempt, cue/model and adjustment are not collapsed.
- No correction entry is not narrated as proof of accuracy or mastery.
- Missing evidence produces a bounded account or clarification request, never invented content.
- Historical report versions remain accessible; regeneration creates a new version.

## 11. Portfolio contract

### 11.1 Canonical meaning

**Portfolio = complete confirmed lesson archive + cumulative learning memory.**

The complete Portfolio preserves:

- every confirmed Class Report in chronological order;
- lesson identity, dates, attendance and source lineage;
- vocabulary and grammar history, without semantic cross-contamination;
- reusable corrections and examples, with their context;
- cumulative goals, priorities and learning resources where authorized;
- historical versions, supersession and unresolved evidence boundaries.

A lesson remains in the archive whether it changes learner state, adds a new vocabulary item, contains a correction or demonstrates reduced support. New topics do not erase older valid learning. A cumulative bank is curated memory, not a replacement for the lesson archive.

### 11.2 No forced progress labels

Labels such as `Strong`, `Active growth`, `Developing`, `Improving`, `Needs Focus` or `Not Assessed` are not the Portfolio's narrative engine and must not be treated as an ordinal progress ladder. Existing legacy templates/generators may retain their historical presentation while compatibility is reviewed, but a new Family Journey must not compress the learner's story into such labels.

Do not convert active goals to on-track, generic evidence highlights to grammar, a missing correction to accuracy, or a repeated state to stagnation. Status fields must preserve their defined semantics and be displayed with the authority level needed to prevent overclaiming.

### 11.3 Portfolio updates

A confirmed lesson is added once, in chronological order, through a versioned update. Cumulative banks are merged deterministically using stable semantic identity and evidence references. Do not rewrite original Class Reports unless a separately authorized correction requires a new version. Historical editions remain intact.

### 11.4 Full Portfolio versus audience summaries

The complete Portfolio remains the evidence archive and cumulative memory. A one-page Parent Edition, Family Journey, learner story or dashboard summary is a separate projection. It must not replace, delete, truncate or silently mutate the full Portfolio. Existing nineteen-section Portfolio structures and supervised family editions remain preserved until a separately reviewed migration changes them.

## 12. Audience projections

One authorized learning history may support three distinct first-class projections:

| Projection | Primary question | Audience and authority |
|---|---|---|
| Teacher Operational Projection | What must I inspect, interpret, decide or follow up? | Teacher-facing; may include internal provenance, uncertainty, support conditions and review tasks |
| Learner Awareness Projection | What can I notice about my own experience, learning and next attempt? | Learner-facing; age-appropriate, elicited reflection and useful direction; no unsupported self-assessment score |
| Family Journey Projection | What should the responsible family understand about direction, journey, evidence and next steps? | Authorized responsible adult; understandable, bounded narrative; no teacher-only content |

These projections may share canonical inputs but must not be collapsed into one generic dashboard. Each has explicit audience, authorization, purpose, language, detail, projection version and acceptance criteria.

### 12.1 Family Journey semantic architecture

```text
WHERE WE'RE GOING
  → THE JOURNEY SO FAR
  → WHAT THE EVIDENCE SHOWS
  → WHAT THE LEARNER CAN NOTICE
  → WHERE WE WALK NEXT
```

This is a semantic contract, not a fixed visual template. Sections may be concise or omitted only when the source genuinely has no content for them; the projection must not invent material to fill a section. A five-lesson cycle may justify a polished family export. An ordinary lesson does not automatically justify another notification or PDF.

### 12.2 Learner awareness

Learner reflection is elicited, not announced. Prompts may ask what the learner remembers, noticed, tried, changed or wants to try again. A learner response is self-perception evidence, not teacher validation or a canonical state change. Keep the learner's words and confidence/support selection distinct from observed performance.

## 13. Publication, communication and parent awareness

### 13.1 Publication is not communication

Class Report confirmation, Portfolio update, canonical reconciliation and dashboard projection follow their own authority gates. Publication to an authorized portal makes information available; it does not imply email, WhatsApp, PDF export or any outbound communication.

An ordinary class may update the authorized dashboard silently. A meaningful movement, sustained concern, milestone, material change, cycle completion or parent action needed may create a Family Communication Candidate. Sending requires teacher confirmation and an authorized recipient/channel.

### 13.2 Parent Awareness Gate, never Validation Gate

For a minor, the responsible adult may access a family projection, become aware of a meaningful update and provide feedback. The adult does not validate the pedagogical state. Parent silence, non-viewing, non-acknowledgement or disagreement cannot approve, veto, delay, invalidate or reverse a confirmed Class Report, Portfolio update or canonical learning record.

Distinguish:

```text
CANONICAL UPDATE
  → FAMILY PROJECTION GENERATED
  → DASHBOARD AVAILABLE
  → COMMUNICATION CANDIDATE (only when warranted)
  → TEACHER CONFIRMED
  → NOTIFICATION SENT
  → DELIVERED (channel evidence)
  → VIEWED (authenticated access evidence)
  → PARENT_AWARE (bounded awareness evidence)
  → ACKNOWLEDGED (optional, if requested)
  → FEEDBACK_RECEIVED (optional, separate record)
```

Definitions:

- `AVAILABLE`: authorized projection is accessible to the authorized adult.
- `SENT`: the channel accepted the send request; not proof of delivery.
- `DELIVERED`: channel returned delivery evidence; not proof of viewing.
- `VIEWED`: authenticated authorized adult accessed the relevant projection. Tracking pixels, background loads or open heuristics alone are insufficient.
- `PARENT_AWARE`: the intended adult accessed the meaningful update or explicitly confirmed awareness through an approved channel. It does not claim comprehension, agreement or validation.
- `ACKNOWLEDGED`: optional response requested for a defined reason and received.
- `FEEDBACK_RECEIVED`: parent-provided information, separately attributed and stored.

If a meaningful update remains unviewed after a reasonable configured period, surface a bounded teacher task: **Family Awareness Pending — meaningful learning update not yet viewed.** The teacher decides whether and how to follow up. No repeated or punitive reminders, surveillance or per-class communication by default.

### 13.3 Safeguarding and privacy

Verify the adult's learner relationship, recipient address/number, channel authorization and contact preferences before sending. Apply least privilege, tenant isolation, retention and applicable child-data protections. Do not expose teacher-only notes, raw transcripts, internal machine metadata or another learner's information. Communication failure does not roll back canonical learning state.

## 14. Golden Witness and portability

Gustavo's five-lesson historical journey is the Golden Witness for the new Family Journey semantic contract. The reference case preserves the five lesson episodes, meaningful return of past forms, the documented `I don't` → `No, I didn't` adjustment with its observed conditions, the `went` / `drank` examples and the return to Science content. It must not infer mastery, independent transfer, durable Science retention or general CEFR progress from these events.

The manual reference artifact is a semantic target, not proof of machine reproducibility. Before the portability test, freeze the exact authorized input bundle and its source/lesson IDs. A second executor receives only that input bundle, the applicable contract and the evidence necessary to interpret it — not the reference prose, output PDF or hidden narrative prompt.

Equivalent output must preserve:

- the five-part Family Journey architecture;
- chronology and meaningful connections across lessons;
- evidence, task purpose, support conditions and uncertainty;
- separation of language use, subject access and subject understanding;
- distinction between observation, interpretation, learner self-perception and teacher decision;
- family-appropriate language and a useful next direction;
- no unsupported mastery, transfer, regression or retention claims.

Evaluation is semantic and pedagogical, not pixel- or sentence-identical. Use a rubric and blinded comparison where practical. The reference may be revealed after the independent output is generated for scoring. Until this test passes, portability is NOT PROVEN.

## 15. Acceptance criteria

### 15.1 Identity and authorization

- A learner-facing read is bound to an authorized `studentId` and tenant scope.
- Email/profile/snapshot/Firestore compatibility data cannot choose or replace the learner after authorization.
- A guardian relation grants only the authorized family view and never teacher authority.
- Missing, revoked, expired, ambiguous or cross-tenant relation fails closed.

### 15.2 Source and evidence

- Every material claim traces to source identity, source system/reference, timestamp and semantic type.
- Source resolution is deterministic across environment states; fallback is explicit and auditable.
- `NOT_RECORDED`, `NOT_TESTED`, `UNKNOWN` and `NOT_APPLICABLE` remain distinct.
- A correction's absence does not become evidence of accuracy or independence.
- Attempt, cue/model, support and adjustment remain distinguishable.
- Language use, task participation and subject understanding are not conflated.

### 15.3 Lifecycle and authority

- Processing, evidence, applicability, review, canonicalization, projection, publication, communication and awareness states remain separate.
- AI proposals cannot create protected canonical state or publish themselves.
- Teacher review is scoped, attributable and versioned.
- Parent acknowledgement and learner self-perception cannot substitute for teacher authority.
- Canonical records are immutable/versioned and independently verified before projection.

### 15.4 Lesson and Portfolio integrity

- One lesson identity yields one canonical lesson, one attendance fact and one current report projection per version; retries do not duplicate them.
- Class Report accounts for all ten semantic obligations and preserves meaningful events without state change.
- Complete Portfolio retains every confirmed Class Report and cumulative memory, with history/versioning.
- Summary projections do not replace or truncate the full Portfolio.
- No unsupported progress labels, mastery, CEFR movement or forced success story.

### 15.5 Projection and awareness

- Teacher, learner and family projections have distinct purpose, audience and authorization.
- Family Journey uses the five-part semantic architecture without inventing missing content.
- Dashboard availability does not trigger communication by default.
- Sending requires teacher confirmation and an authorized recipient/channel.
- SENT, DELIVERED, VIEWED, PARENT_AWARE, ACKNOWLEDGED and FEEDBACK_RECEIVED are not conflated.
- Parent non-response cannot block canonical updates.
- Unviewed meaningful updates may create a bounded teacher follow-up task.

### 15.6 Golden Witness portability

- Input bundle and evidence provenance are frozen and reproducible.
- Independent executor does not receive the reference narrative as hidden input.
- Output passes the semantic rubric and evidence-boundary review.
- Failed/partial reproduction is recorded as such; it does not invalidate the value of the manual reference artifact.

## 16. Required test scenarios

1. **Same state, meaningful revisit:** lesson appears in report and archive without fabricated state change.
2. **No correction recorded:** narrative does not infer accuracy, independence or mastery.
3. **Prompted adjustment:** a model/cue followed by a corrected answer is not called spontaneous self-correction.
4. **More complex task, more support:** the event may represent meaningful development without a reduced-support claim.
5. **Scaffolded Science task:** language-mediated participation is described separately from independent subject mastery and durable recall.
6. **Later partial recall:** record what returned and what needed support; do not generalize to all Science or English ability.
7. **No opportunity:** use NOT_TESTED rather than regression or failure.
8. **Duplicate source/retry:** same lessonId and operation do not duplicate lesson, report, attendance or memory.
9. **Source outage:** explicitly authorized continuity snapshot is marked; no silent source substitution.
10. **Guardian access:** authorized parent sees only the child's family projection; guardian identity is not substituted for learner identity.
11. **Parent does not view:** canonical state remains valid; teacher receives a bounded awareness-pending task only when significance/time rules warrant.
12. **Parent acknowledges/disagrees:** response is stored separately and does not change pedagogical state.
13. **Ordinary class:** dashboard updates without automatic email/PDF/WhatsApp.
14. **Meaningful cycle completion:** family communication candidate is created and cannot be sent without teacher confirmation.
15. **Independent Gustavo replay:** separate executor reproduces equivalent truthful journey from frozen inputs and contract only.

## 17. Rollout sequence and proof gates

1. **Identity, sources, states and authority:** reconcile the existing contracts, schema and runtime against sections 2–9; close P0 deviations.
2. **Unified Lesson & Portfolio Contract vNext:** this document is the frozen semantic baseline; any change requires a versioned amendment.
3. **Audience/product contracts:** reconcile Class Report, full Portfolio, Teacher Operational, Learner Awareness, Family Journey and parent-awareness contracts to this baseline.
4. **Acceptance suite:** implement the scenarios in section 16 as behavior-focused tests, not only source-fragment self-tests.
5. **Gustavo historical pilot:** freeze the authorized five-lesson evidence bundle; reconcile each claim to the five Class Reports; keep full Portfolio history intact.
6. **Golden Witness portability:** run an independent executor without hidden reference prose and score semantic equivalence.
7. **Implementation / Preview:** implement only after contract and acceptance gates; run build, unit/contract tests, access tests and Preview verification.
8. **Release decision:** production deployment, data migration, guardian notification and automation activation each require their own explicit approval and proof. A READY deployment alone is not runtime certification.

## 18. Implementation status boundary

At freeze time, the following are **specified**, not thereby proven implemented:

- complete end-to-end provenance envelope for every projection field;
- deterministic source resolution and explicit continuity-snapshot audit state;
- stable lessonId-based deduplication across repository/pipeline reports and attendance;
- fully separated processing/evidence/applicability/review/canonical/projection/publication/communication/awareness state machines;
- all P0 dashboard truth/provenance repairs from the September audit;
- a portable, canonical-input Family Journey generator;
- authenticated parent-view and `PARENT_AWARE` lifecycle;
- teacher-confirmed notification and follow-up workflow;
- independent Gustavo Golden Witness replay.

Existing contracts, generators, supervised family editions, canonical record types and projection code are prior implementation assets. They must be inspected and reused where compatible; this contract does not imply a greenfield rebuild or claim that all existing paths comply.

**Operational safety:** `PIPELINE_AUTOMATION_FROZEN=true` remains unchanged. No production writes, migrations, deployments, outbound family communications or feature-gate activation are authorized by this document.