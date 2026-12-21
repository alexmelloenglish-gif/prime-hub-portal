# PRIME Learning OS — Product Thesis

**Version:** 0.1 — Discovery  
**Date:** 2026-09-12  
**Status:** CANONICAL DISCOVERY BASELINE — subject to deliberate refinement  
**Owner:** PRIME Digital Hub

## 1. Purpose

This document preserves the first consolidated product thesis for PRIME Learning OS. It separates what is already a product invariant from hypotheses that still require validation.

PRIME is not intended to replace the teacher. It is a learning-intelligence system that preserves teacher authority, turns learning interactions into usable context, and keeps pedagogical decisions alive between sessions.

## 2. Core product thesis

> **Intelligence prepares. Teacher decides. Dashboard explains. Companion activates. Student attempts create new evidence.**

The product is a closed learning loop rather than a collection of dashboards:

```text
LEARNING INTERACTION
        ↓
CAPTURE
        ↓
PRIME INTELLIGENCE
        ↓
CANDIDATE
        ↓
HUMAN AUTHORITY
        ↓
CANONICAL LEARNING RECORD
        ↓
   ┌───────────────┐
   ↓               ↓
DASHBOARD       COMPANION
Memory / Map    Action / Practice
                   ↓
                ATTEMPT
                   ↓
             NEW EVIDENCE
                   ↓
             PRIME TEACHER
                   ↓
              NEXT DECISION
                   ↺
```

## 3. Canonical product responsibilities

### Student Dashboard — Memory, transparency and direction

**Primary question:** “What does PRIME know about my learning, why is that interpretation valid, and where am I going?”

The Dashboard is the authorized longitudinal projection of learning. It is relatively stable and consultative.

Responsibilities:
- current teacher-validated state;
- target and pedagogical direction;
- what changed;
- current focus;
- relevant evidence;
- lesson history;
- authorized goals;
- selected vocabulary and learning memory;
- provenance and temporal distinctions where appropriate.

The Dashboard is the **map of learning**. It should not become a daily task manager.

### PRIME Companion — Action between learning interactions

**Primary question:** “What should I do now to continue learning?”

The Companion converts authorized direction into small, executable actions.

Canonical surfaces:
1. **Today** — what matters now and the next useful action.
2. **Practice** — vocabulary reuse, speaking, rewriting, homework and other short actions.
3. **Goals** — weekly priorities translated into executable steps.
4. **Prepare** — preparation, questions and context for the next interaction.

The Companion should create continuity, not duplicate Dashboard history.

It may capture:
- text attempts;
- audio attempts;
- rewrites;
- questions;
- reflections;
- preparation;
- task completion.

A student attempt is not automatically progress or validated evidence.

### PRIME Teacher — Decision and operational authority

**Primary question:** “What deserves my attention and what decision must I make now?”

PRIME Teacher is the teacher-facing operational product. It should not be a mobile clone of the Admin Panel.

Initial high-value surfaces:
1. **Today / Inbox** — decisions and exceptions requiring attention.
2. **Review** — candidate evidence, uncertainty and context.
3. **Students** — rapid learner context.
4. **Prepare** — next-session focus and preparation.

Typical actions:
- review;
- approve;
- edit;
- reject;
- return for revision;
- confirm next focus;
- create guidance;
- review student attempts;
- prepare the next interaction.

The system prepares; the teacher remains pedagogical authority.

### PRIME Intelligence — Invisible infrastructure

Responsibilities:
- capture authorized learning artifacts;
- preserve provenance;
- generate evidence/assessment candidates;
- identify uncertainty;
- prepare recommended next actions;
- route items to human review;
- support canonicalization only after authorized transitions.

Infrastructure complexity — GitHub, Vercel, WIF, hashes, model credentials and pipelines — must disappear from normal teacher and learner experience.

## 4. Canonical semantic boundaries

These distinctions are product invariants:

- **AI output ≠ pedagogical authority**
- **Attempt ≠ Evidence Candidate**
- **Evidence Candidate ≠ Teacher-validated Evidence**
- **Teacher-validated Evidence ≠ Assessment**
- **Assessment ≠ Progress**
- **APPROVED ≠ CANONICALIZED ≠ PROJECTED**
- **Dashboard never reads candidate state**
- **AI cannot directly write canonical learning state**
- **Teacher approval is an authority transition**
- **Student activity can create new material for review without creating learning truth**

Core object vocabulary should remain domain-agnostic where possible:

```text
Organization
Instructor
Learner
Program
Session
Source
Candidate
Evidence
Assessment
CanonicalRecord
LearningAction
Attempt
Projection
```

Avoid prematurely encoding English-specific assumptions into the platform core.

## 5. Closed learning loop

The target experience is:

```text
Real lesson / learning interaction
        ↓
Capture
        ↓
AI prepares interpretation
        ↓
Teacher reviews
        ↓
Teacher approves / edits / rejects
        ↓
Canonical learning state
        ↓
Dashboard explains
        ↓
Companion proposes authorized action
        ↓
Learner acts
        ↓
Attempt captured
        ↓
New evidence candidate
        ↓
Teacher reviews
        ↓
Next interaction begins with memory
```

The next session should not start from zero.

## 6. Product portfolio hypothesis

### PRIME Direct — B2C

PRIME/its teachers teach learners directly. This remains the live laboratory for the platform and the highest-control environment for validating pedagogy and workflows.

### PRIME Teacher — B2B2C

Subscription product for independent teachers and teaching professionals.

Value proposition hypothesis:

> **Know what happened. Know who needs you. Know what to do next.**

The teacher receives an intelligence workspace and can offer the Companion/Dashboard experience to their learners.

Potential model:
- teacher subscription;
- active learner allowance;
- intelligence processing allowance;
- premium modules.

### PRIME School — B2B

Multi-teacher, multi-learner institutional product.

The institution may retain its existing LMS/ERP/workspace while PRIME becomes an intelligence and action layer over authorized educational data.

Principle:

> **Keep your systems. Add the learning intelligence layer.**

Requires strong tenancy, roles, governance, auditability and data isolation.

### PRIME Enterprise / University — hypothesis

Potential institutional layer including:
- programs;
- SSO;
- institutional governance;
- integrations;
- configurable retention;
- analytics;
- custom Companion experiences;
- SLA and enterprise controls.

This is an exploration direction, not an MVP requirement.

## 7. Discipline and market expansion hypothesis

The architecture should not assume that PRIME is permanently limited to English.

Potential programs include:
- English and other languages;
- academic subjects;
- exam preparation;
- academic English;
- tourism/hospitality communication;
- corporate communication;
- study-abroad preparation;
- other instructor-led learning programs.

The reusable platform abstraction is:

```text
Learner
→ Learning Interaction
→ Evidence
→ Interpretation
→ Human Decision
→ Learning State
→ Action
→ Attempt
→ New Evidence
```

Pedagogical rules belong to the Program/Methodology layer.

## 8. In-person learning

In-person capture is strategically important.

A learning interaction should not require a scheduled online meeting to exist. Calendar identity is a valuable source of evidence, not the sole authority for lesson existence.

Potential sources may include authorized:
- Meet/Gemini artifacts;
- in-person transcripts;
- teacher notes;
- learner submissions;
- assessments;
- institutional sources.

Unscheduled or poorly diarized interactions must preserve uncertainty rather than fabricate speaker attribution or lesson identity.

## 9. Data and trust position

PRIME should not position itself as a system that “discovers a learner’s personality” from purchased or incidental data.

Institutional value should be framed as transforming **authorized educational data into useful continuity and action**.

Prefer defensible signals:
- observed learning behavior;
- demonstrated skills;
- teacher-validated evidence;
- learner-declared preferences;
- goals;
- attempts;
- engagement with assigned actions.

Sensitive or speculative psychological/personality inference is outside the current canonical thesis and requires separate governance/legal/product review before consideration.

## 10. Tenancy and authority direction

Future commercial distribution requires explicit isolation:

```text
Organization
    ↓
Instructor
    ↓
Learner
    ↓
Session
    ↓
Source / Attempt
```

Authority principles:
- AI → candidate only;
- authorized instructor → pedagogical review/decision;
- learner → own permitted data and attempts;
- school administrator → organization-scoped administration;
- platform administrator → platform operations, not automatic pedagogical authority.

Multi-tenancy must be designed before broad commercial rollout, even if the first operational slice remains single-organization.

## 11. What we will not build by default

PRIME should avoid:
- a mobile clone of the Student Dashboard;
- a generic flashcard app;
- a chatbot pretending to replace the teacher;
- artificial progress percentages without pedagogical authority;
- automatic claims of mastery from student attempts;
- gamification disconnected from learning purpose;
- automatic publication of AI interpretations;
- a Teacher app that merely reproduces the Admin Panel;
- premature Enterprise features before the core loop works.

## 12. Immediate product milestone

Do not build the entire platform surface at once.

Prove one complete vertical slice:

```text
REAL INTERACTION
→ Candidate
→ PRIME Teacher review
→ Teacher decision
→ Canonicalization
→ Authorized next action
→ PRIME Companion
→ Learner attempt
→ New candidate/evidence
→ Teacher review
```

Success criterion:

> A teacher can operate the pedagogical loop without opening GitHub, Vercel, Cloud Shell, database consoles or pipeline logs.

The Valeria in-person/unscheduled lesson is an important discovery witness for capture and Candidate generation, but it does not by itself prove the complete closed loop.

## 13. Product success test

Before broad commercialization, PRIME should demonstrate that a teacher can work through ordinary teaching days primarily through PRIME Teacher while learners receive meaningful between-session continuity through PRIME Companion.

The product wins when infrastructure becomes invisible and the system reliably answers:

**Teacher:** What needs me now?  
**Learner:** What should I do now?  
**Dashboard:** What does PRIME know, and why?  
**Intelligence:** What can be prepared without stealing human authority?

## 14. Exploration backlog — not canonical commitments

Ideas to refine:
- teacher mobile/PWA packaging;
- Companion white-labeling;
- school/university integrations;
- LMS/API/Sheets ingestion;
- configurable Program/Methodology contracts;
- multilingual and multi-subject modules;
- tourism/hospitality companions;
- corporate learning;
- pricing by seats, active learners and intelligence usage;
- marketplace/distribution possibilities;
- institutional analytics;
- notifications and action reminders;
- native apps after recurrence is proven.

## 15. Governance of this thesis

This file is the canonical **product discovery baseline**, not a technical implementation contract.

Changes should be classified as:
- **CANONICAL CORE** — settled product principle;
- **PRODUCT HYPOTHESIS** — plausible direction requiring validation;
- **EXPLORATION** — idea not yet authorized as roadmap.

Technical implementation belongs in architecture documents. Evidence that implementation works belongs in audit/checkpoint documents. Product decisions should be recorded separately in the Product Decision Log.

## 16. Product center — Learning Awareness + Learning Memory

**Status:** CANONICAL CORE — product direction made explicit on 2026-12-21. This section refines, and does not replace, the existing Learning Machine Canon, System Governance Canon, Learning Narrative Machine and Student Dashboard Presentation Contract.

PRIME's product is not a transcript, Class Report, Portfolio, Current State card, Error Log, dashboard, or AI-generated interpretation in isolation. Those are infrastructure and projections supporting the actual learner experience:

> **PRIME helps learners become better observers of their own learning journey.**

The product makes learning experience, continuity and meaning visible to the learner and teacher. It helps the learner understand what they were doing, why it mattered, what happened when they tried, what they are beginning to notice, and how today's experience connects with earlier and future learning. The product is not reducible to progress tracking or a single score/state.

### 16.1 One learning event, multiple dimensions

A single lesson event may carry several simultaneous, non-competing dimensions. Preserve them as distinguishable aspects of the same event rather than forcing them into one field such as What Changed or Current State:

1. **Meaning / topic:** what the learner was communicating, exploring or trying to understand.
2. **Communicative function / use:** what the learner was doing with language or another learned capability (telling a story, making plans, explaining, comparing, asking, negotiating, participating in a subject task).
3. **Language / form:** the vocabulary, structures, discourse resources and forms that appeared or were retrieved in that use.
4. **Performance conditions:** what was attempted, what succeeded or did not, and whether performance was spontaneous, prompted, modelled, supported, reconstructed or independently retrieved where evidence permits.
5. **Monitoring / adjustment:** noticing, questioning, repair, self-correction or revision, with the sequence and support preserved.
6. **Learning edge:** the relationship between the attempt and the current pedagogical direction; whether the learner remained in a familiar range, extended use, or attempted something not yet secure. This is a teacher-interpreted lens, not an automatic difficulty or progress score.
7. **Longitudinal connection:** how this episode relates to prior encounters, opportunities, contexts, retrieval and later reuse.
8. **Learner awareness:** what the learner themselves noticed, articulated, questioned or came to recognize.
9. **Pedagogical direction:** what the teacher decides deserves another encounter, a different context, more support, less support or no immediate action.

Not every event will have evidence for every dimension. Unknown or unobserved dimensions remain unknown; the machine must not fill them with inference. These dimensions are not a new mandatory taxonomy or a requirement to create nine database columns. They are a product and interpretation model that existing evidence, authority and projection contracts must be able to preserve without collapsing distinctions.

### 16.2 Meaning/use before form retrieval

The learner-facing sequence should normally begin with the meaning and purpose of the experience, then invite retrieval of the language or capability that made it possible, and only then draw attention to form when useful:

**Meaning and use → language retrieval → form awareness.**

Examples:
- Not merely “Today we studied Simple Past,” but “You told a story about what happened at the weekend.” Then: “What language helped you tell that story?”
- Not merely “We learned going to,” but “We made plans.” Then invite the learner to retrieve how they expressed a plan, for example “I'm going to…”.

Grammar and form are not discarded. They are anchored in the communicative purpose in which they were used. This is a default pedagogical orientation, not a rigid script; teacher judgment and the actual lesson purpose govern the sequence.

### 16.3 Familiar material, new relationship — old stuff plus

A return to familiar material is not automatically repetition without value and does not need to be misrepresented as a new grammatical achievement. PRIME should be able to show a changed relationship with the same learning object:

- previously recognized a form in an exercise;
- later retrieved it with a cue;
- subsequently used it to communicate personal meaning;
- later reused it in a different context or with less support.

The system may describe the difference only when the relevant earlier and current evidence exists. It must not infer mastery, transfer, independence or durable retention from one episode. The product language should make the new use understandable without manufacturing a state change.

### 16.4 Awareness is elicited, not announced

The learner experience should help the learner notice what happened, rather than tell them what they learned as a verdict. Reflection is conversational, retrieval-driven and proportionate to the lesson. A short exchange of roughly 2–4 minutes is a design example, not a mandatory timer or fixed questionnaire:

- What did you talk about or try today?
- What were you doing with English / the skill?
- What helped you do it?
- What do you notice compared with an earlier attempt?

The teacher may reveal a supported connection (“Last time you recognized this in an exercise; today you used it to tell your own story”). Do not require eight questions after every lesson, turn reflection into a compliance ritual, or infer metacognitive awareness merely because a learner gives an answer. Learner statements are learner-generated evidence about their experience; pedagogical meaning and state decisions remain subject to the existing human authority model.

### 16.5 The continuity loop

The product experience is a recurring cycle:

```text
Experience
  → noticing / retrieval
  → reflection and meaning-making
  → future attention or teacher decision
  → new experience
  → connection with accumulated learning memory
```

The Dashboard provides continuity between lessons; it does not replace the learning interaction. The learner should be able to recognize a journey, understand why today's work mattered, identify what they are working toward and look back at meaningful connections. The teacher remains the pedagogical owner and decides what deserves another encounter.

### 16.6 Architectural and acceptance consequences

- Preserve the distinction between **event**, **pedagogical interpretation**, **pattern** and **authorized learner state**. A meaningful event or narrative may exist without a state change.
- Evidence and narrative must retain source/lesson identity, temporal order, task purpose, relevant conditions, support and uncertainty where available.
- A single event may support several dimensions; projections may select and simplify them for the audience but must not erase the underlying distinctions.
- Current State and What Changed are bounded dashboard projections, not containers for the whole learning event. The Class Report and Portfolio preserve richer episode and longitudinal context under their existing contracts.
- Learner-facing surfaces lead with meaning, use, connection and understandable next action. Internal evidence, provider provenance, technical workflow and authority mechanics remain behind the surface.
- Teacher Intelligence may show the full multidimensional evidence and uncertainty needed for a decision. AI proposes; the teacher interprets and decides.
- No progress percentage, mastery claim, CEFR movement, transfer claim or durable-retention claim may be generated merely to make the journey look linear.

**Product acceptance test:** after viewing an authorized lesson reflection and its longitudinal connection, a learner can explain in ordinary language (a) what they were trying to do, (b) what helped them do it, and (c) how it relates to something encountered before or what they may try next — without being required to interpret internal evidence labels or engineering language. A teacher can inspect the supporting evidence and retain authority over the interpretation and next pedagogical decision.

This section makes explicit the product center already implicit in the existing PRIME canons. It does not claim that every consequence is already implemented in the current UI or runtime; implementation and validation remain separately evidenced.

## 17. Portfolio experience — evidence archive transformed into a learning journey

**Status:** PRODUCT REQUIREMENT / validated design direction, 2026-12-21. Gustavo's September 2026 five-lesson Portfolio is the first concrete test case. Its source evidence is retained; the presentation layer is what changes.

### 17.1 Two complementary layers

The full Portfolio remains the **Lesson Archive + Cumulative Learning Memory**: attendance, dated Class Reports, exact learner language, corrections, vocabulary bank, grammar history, activity contexts, support conditions and source references. These factual records are valuable and must not be discarded or rewritten to fit a narrative.

The Parent Edition is a concise interpretation/presentation layer. It should not reproduce the full archive or lead with operational status labels. It turns verified records into an intelligible account of direction, journey, evidence, learner awareness and continuity. The archive remains inspectable behind the story.

### 17.2 Parent Edition narrative order

Replace the default sequence `Learning Snapshot → Progress at a Glance → statuses → priorities` with:

1. **WHERE WE'RE GOING** — meaningful purpose and current direction, not merely a level label or list of grammar targets.
2. **THE JOURNEY SO FAR** — a chronological, connected account of experiences and changing uses across lessons.
3. **WHAT THE EVIDENCE SHOWS** — selected dated examples, exact learner language, context and support; distinguish observed fact from interpretation.
4. **WHAT THE LEARNER CAN NOTICE** — short, age-appropriate prompts inviting the learner to recognize their own actions and connections. Do not invent learner reflection or attribute awareness not recorded.
5. **WHERE WE WALK NEXT** — a small number of meaningful next opportunities, framed as invitations/quests and linked to the journey, not deficit labels.

Do not add pages merely to fit this structure. Prefer a concise Parent Edition; link or append the complete archive separately. The five Class Reports and cumulative banks remain intact.

### 17.3 Narrative is evidence-linked, not promotional

Connect dated episodes to explain what the learner was doing with English, how language reappeared, what changed in the relationship with it, what support was recorded, and what remains unknown. Preserve exact examples and dates where useful. A narrative may connect several episodes without claiming a linear skill ladder.

Keep four epistemic categories distinct:
- **Observed:** directly recorded words, actions, task outcomes, recall, correction or attendance.
- **Supported interpretation:** a cautious explanation connecting multiple observed episodes, with the evidence trail available.
- **Unknown / not recorded:** no inference. Absence of a correction entry is not evidence of accuracy, mastery, absence of difficulty or independent performance.
- **Teacher decision:** next pedagogical action, explicitly owned by the teacher rather than generated as an autonomous machine verdict.

### 17.4 Remove categorical skill labels as the default narrative

Do not lead with or mechanically assign `Strong / Active growth / Developing / Needs Focus` to broad domains such as Listening, Grammar, Vocabulary or Speaking. Such labels flatten different tasks, contexts, purposes, supports and evidence conditions. If a rating is genuinely required for a defined assessment, it must be task-bounded, criteria-based, dated, supported by comparable evidence and clearly separated from the learner's broader identity or global ability.

Prefer concrete descriptions: what the learner attempted, in which context, what language appeared, what support was used, what was retrieved later, what was noticed or self-corrected, and what opportunity follows.

### 17.5 Progress is multidimensional; support is one evidence dimension

Retire the definition `Progress means needing less help across similar activities.` Needing less help may be evidence of development when tasks are sufficiently comparable, but it is not the definition of progress.

Possible learning movement, when supported by evidence, includes attempting more complex language (even with temporarily greater support); consolidating availability; using familiar language for a new communicative purpose; reusing it in a different context; noticing and repairing one's own response; retrieving after an interval; maintaining availability; or changing the quality, range or purpose of participation. These are possible dimensions, not automatic achievements. Do not combine them into a single score or infer them without evidence.

Record support alongside the attempt (for example: independent, cue, prompt, model, repetition, visual/scaffold). Do not use support as a universal proxy for progress. A supported attempt remains meaningful evidence of what happened under those conditions.

### 17.6 Gustavo September 2026 — first narrative test

The source Portfolio documents five attended lessons from 18 August to 15 September 2026. A grounded narrative can connect: personal experiences and first past-form attempts (18 Aug); school and travel reading/listening (25 Aug); exam review and `Did you rode? → Did you ride?` (1 Sep); Science learning about nutrition and digestion through pictures, matching, gap-fills, sequencing and recall (8 Sep); and the return to Science plus general English, including `I don't` → `No, I didn't`, and `went` / `drank` in personal sentences (15 Sep).

This supports a story about Gustavo using English to talk about his own world, revisiting past language across contexts, and noticing/correcting a response in the latest documented lesson. It does not establish mastery of Simple Past, independent control across contexts, or durable retention of all Science content. The Science recall a week later is evidence about the content retrieved in that check, not a direct measure of English proficiency.

The Class 4 statement `No specific correction was recorded for this lesson` must remain a fact about the record only. It must not be translated into 'no errors', 'accurate', 'mastered' or 'independent'. The same report records that clues and models supported most activities, with some recall without a model near the end.

### 17.7 Learner-facing Journey + Awareness Check-In

The child-facing experience may use a journey metaphor and age-appropriate language (for example, **My English Journey**, **Look How Far You Walked**, **Strong & Smart Moments**, **Growing Now**, **Learning Detective**, **Next Quest**). These are prototype labels, not mandatory fixed sections. The experience should invite the learner to notice specific evidence and choose a next attempt, not announce a verdict about their ability.

A Journey Check-In is not a scored quiz. Its sequence is: retrieval/production first; learner reflection second. The learner may describe whether an attempt felt `by myself`, `with one clue`, `with a model`, or `I want to try again`. This self-report is a distinct perspective, not a replacement for teacher-observed evidence. Do not calculate a total score or treat perceived ease as proof of mastery.

### 17.8 Error, noticing and progress

Do not encode `mistake = guaranteed progress`. An error can be evidence that the learner attempted something and can create an opportunity for noticing, feedback, retrieval and a future attempt. Whether learning follows must be established through subsequent evidence; the error alone does not guarantee durable change or that it will never recur.

### 17.9 Prototype artifacts and implementation boundary

The first proposed prototype package is:
- `Gustavo_5_Lesson_Journey_Report_Family.docx` — family-facing five-lesson journey report.
- `Gustavo_My_English_Journey_5_Lessons.docx` — young-learner journey experience.
- `Gustavo_Journey_Check_In_Google_Forms_Blueprint.docx` — retrieval and awareness check-in blueprint.

These filenames and intended roles are recorded as a prototype handoff supplied on 2026-12-21. Their binary contents, layout, exact wording, Google Forms implementation and learner usability are not certified by this record. Review the actual files and test the form before calling the prototype validated or deployed.

**Acceptance criteria:** (a) factual archive and Class Reports remain intact; (b) family narrative traces to dated evidence; (c) no broad unsupported skill labels or single-axis progress definition; (d) support and uncertainty remain visible; (e) learner reflection is not scored as proficiency; (f) teacher retains pedagogical authority; (g) learner can identify what they tried, what helped, what they noticed and a meaningful next attempt.

## 18. Awareness closes the educational loop — and Family Journey is first-class

**Status:** PRODUCT REQUIREMENT / architecture direction, 2026-12-21. Normative workflow details: [Family Journey Projection & Awareness Contract v1.0](../architecture/FAMILY-JOURNEY-PROJECTION-AND-AWARENESS-CONTRACT-V1.0_2026-12-21.md).

### 18.1 Information is not yet awareness

PRIME distinguishes:

```text
INFORMATION EXISTS → INFORMATION IS ACCESSIBLE → INFORMATION HAS BEEN NOTICED
```

A report generated is not necessarily understood. A dashboard available is not necessarily seen. A parent authorized to access information is not necessarily aware of it. Awareness requires evidence that the intended person accessed or explicitly confirmed awareness of a meaningful update; access is not proof of comprehension or agreement.

### 18.2 Three first-class audience projections

- **Teacher Operational Projection:** what the teacher needs to inspect, interpret and decide.
- **Learner Awareness Projection:** what the learner can notice about their own experience, learning and next attempt.
- **Family Journey Projection:** what the responsible family should understand about the learner's direction, journey, evidence and next steps.

These are distinct audience projections over authorized canonical history, not three names for one dashboard. The Family Journey is a first-class projection type, not an improvised export. Its semantic architecture is WHERE WE'RE GOING → THE JOURNEY SO FAR → WHAT THE EVIDENCE SHOWS → WHAT THE LEARNER CAN NOTICE → WHERE WE WALK NEXT. The complete Portfolio remains the evidence archive and cumulative memory; the Family Journey does not replace it.

### 18.3 Parent Awareness Gate, never a pedagogical Validation Gate

For a minor, PRIME should distinguish projection availability, communication, delivery, view and optional acknowledgement. The responsible adult may be informed and may provide feedback; the adult does not validate pedagogical state. The teacher remains the pedagogical authority.

Parent silence, non-viewing or non-acknowledgement must never prevent, delay, invalidate or reverse a confirmed Class Report, Portfolio update or canonical learning state. `PARENT_AWARE` is a communication/awareness state, not a pedagogical approval state. Feedback is separately attributed and cannot silently mutate canonical learning records.

### 18.4 Projection is not communication

Every confirmed class follows the authorized Class Report → Portfolio update → canonical reconciliation → dashboard projection path. That does not imply an email or PDF after every class. Ordinary lessons may update the dashboard silently. A meaningful movement, sustained concern, milestone, cycle completion, material change or parent action needed may create a family communication candidate. Sending requires teacher confirmation.

If a meaningful update remains unviewed after a reasonable configured period, PRIME may surface a bounded teacher task: **Family Awareness Pending — meaningful learning update not yet viewed.** The teacher chooses the appropriate follow-up. Notifications must be restrained, deduplicated, privacy-aware and non-invasive.

### 18.5 Awareness extends the learning loop

```text
Experience → Evidence → Interpretation → Memory → Projection → Awareness → Informed Action
    ↑                                                                  │
    └──────────────────── next learning experience ────────────────────┘
```

Awareness makes information usable: it supports learner agency, teacher decisions and informed family participation. Transparency therefore includes reasonable efforts to bring meaningful information to the intended person, not merely publishing it. It does not mean harassment, constant notifications or a guarantee that every recipient understands every update.

### 18.6 Reproducibility is a separate proof obligation

Gustavo's five-lesson Family Journey is the Golden Witness/reference implementation for semantic evaluation. Manual creation demonstrates a useful output, not machine reproducibility. A separate executor must produce an equivalent truthful narrative from authorized canonical input and the Family Journey contract alone, without receiving the reference prose as a hidden crutch. Evaluate semantic architecture, evidence fidelity, uncertainty, audience separation and pedagogical meaning; identical wording or pixels are not required.

**Implementation boundary:** these principles define product requirements. They do not assert that parent notification, authenticated view events, `PARENT_AWARE` state, teacher follow-up tasks or independent executor portability are implemented. Verify and build those separately; do not unfreeze automation or send production notifications merely by adopting this thesis.

## 19. Unified Lesson & Portfolio semantic baseline

The product requirements in sections 16–18 are governed at the shared semantic level by `UNIFIED-LESSON-AND-PORTFOLIO-CONTRACT-VNEXT_2026-12-21.md`, recorded on `main` on 21 December 2026 as an owner-directed semantic freeze. This is a later, independently established mainline contract that incorporates relevant September architecture and subsequent product requirements; it is not dependent on merging PR #42. PR #42 remains closed and unmerged, preserving its 20 September contract, awareness handoff, Gustavo Golden-Witness comparison and machine-result records as historical provenance. Do not merge that branch wholesale because it also contains obsolete UI/runtime edits. The September artifacts remain important evidence of prior work and must be reconciled with—not substituted for—the current mainline semantic baseline.

The semantic freeze does not certify that every implementation, dashboard projection or runtime path conforms. It does not authorize production writes/migrations/deployment, send family communications or unfreeze automation.