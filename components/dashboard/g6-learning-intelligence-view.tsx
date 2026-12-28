import type { G6DashboardConsumerResult } from '@/lib/g6-dashboard-consumer'

function dateLabel(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? 'Recently verified'
    : date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

export function G6LearningIntelligenceView({ result }: { result: G6DashboardConsumerResult }) {
  if (result.status !== 'VERIFIED') {
    if (result.choices?.length) {
      return (
        <main className="mx-auto max-w-4xl space-y-5 py-8">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm font-semibold text-blue-700">PRIME Learning Journey</p>
            <h1 className="mt-2 text-2xl font-bold text-[#0a235c]">Choose a learner profile</h1>
            <p className="mt-4 text-sm leading-7 text-slate-700">This account has access to more than one learner. Select the profile you want to view.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {result.choices.map((choice, index) => (
                <a key={choice.studentId} href={'/dashboard?studentId=' + encodeURIComponent(choice.studentId)} className="rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm font-semibold text-[#0a235c] hover:bg-blue-100">
                  Open learner profile {index + 1}
                </a>
              ))}
            </div>
          </section>
        </main>
      )
    }
    const message = result.reason === 'AMBIGUOUS_RELATION'
      ? 'We could not confirm which learner profile this account is allowed to access. Please contact PRIME to confirm the correct profile.'
      : result.reason === 'G5_CANONICAL_OR_G3_LINEAGE_MISMATCH' || result.reason === 'G5_PROJECTION_HASH_MISMATCH'
        ? 'We could not verify the source of this learning update, so it has been withheld until PRIME can review it.'
        : result.reason === 'VERIFIED_G5_PROJECTION_NOT_FOUND'
        ? 'Your learning record is not available for this account yet. No unverified learning information has been shown.'
        : result.reason === 'G6_CONSUMER_SOURCE_UNAVAILABLE'
          ? 'We could not verify your learning record right now. Please try again later.'
          : 'We could not confirm an authorized learner profile for this account. Please contact PRIME for access support.'

    return (
      <main className="mx-auto max-w-4xl space-y-5 py-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <p className="text-sm font-semibold text-blue-700">PRIME Learning Journey</p>
          <h1 className="mt-2 text-2xl font-bold text-[#0a235c]">Your learning profile needs confirmation</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-700">{message}</p>
        </section>
      </main>
    )
  }

  const { projection } = result
  const { payload } = projection
  const hasCurrentState = Boolean(
    payload.currentState.level || payload.currentState.targetLevel || payload.currentState.learningFocus,
  )

  return (
    <main
      className="mx-auto max-w-6xl space-y-7 pb-8"
      data-g6-consumer-status={projection.status}
      data-g6-consumer-hash={projection.consumerProjectionHash}
      data-g6-relation-id={projection.accountLearnerRelation.relationId}
      data-g6-relation-type={projection.accountLearnerRelation.relationType}
      data-g6-relation-source-type={projection.accountLearnerRelation.sourceType}
      data-g6-relation-source-reference={projection.accountLearnerRelation.sourceReference}
      data-g6-canonical-record-id={projection.canonical.canonicalRecordId}
      data-g6-teacher-decision-id={projection.canonical.teacherDecisionId}
      data-g6-authority-scope={projection.canonical.authorityScope}
      data-g6-g3-verification-id={projection.upstream.g3VerificationId}
      data-g6-upstream-verified-at={projection.upstream.verifiedAt}
      data-g6-canonical-version={projection.canonical.canonicalVersion}
      data-g6-canonical-hash={projection.canonical.canonicalHash}
      data-g6-upstream-projection-id={projection.upstream.projectionId}
      data-g6-upstream-projection-key={projection.upstream.projectionKey}
      data-g6-upstream-projection-hash={projection.upstream.projectionHash}
      data-g6-upstream-projection-version={projection.upstream.projectionVersion}
    >
      <section className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-6 shadow-sm md:p-8">
        <p className="text-sm font-semibold text-blue-700">Your PRIME Learning Journey</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0a235c] md:text-4xl">Your learning, clearly in view.</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700">
          A focused view of your current learning priorities, useful insights and the next step in your progress.
        </p>
        <p className="mt-4 text-xs text-slate-500">Latest verified learning update: {dateLabel(projection.upstream.verifiedAt)}</p>
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">NOW</p>
          <h2 className="mt-1 text-2xl font-bold text-[#0a235c]">Your current learning picture</h2>
        </div>
        {hasCurrentState ? (
          <div className="grid gap-4 md:grid-cols-3">
            {payload.currentState.level ? (
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold text-slate-500">Your English now</p>
                <p className="mt-2 text-xl font-bold text-[#0a235c]">{payload.currentState.level}</p>
              </article>
            ) : null}
            {payload.currentState.targetLevel ? (
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold text-slate-500">Your target</p>
                <p className="mt-2 text-xl font-bold text-[#0a235c]">{payload.currentState.targetLevel}</p>
              </article>
            ) : null}
            {payload.currentState.learningFocus ? (
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-3">
                <p className="text-xs font-semibold text-slate-500">Current focus</p>
                <p className="mt-2 text-base leading-7 text-slate-800">{payload.currentState.learningFocus}</p>
              </article>
            ) : null}
          </div>
        ) : (
          <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">Your current level and focus have not yet been established.</p>
        )}
      </section>

      {payload.priorities.length ? (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">NOW</p>
          <h2 className="mt-1 text-xl font-bold text-[#0a235c]">What matters next</h2>
          <ul className="mt-4 space-y-3">
            {payload.priorities.map((priority, index) => (
              <li key={index} className="flex gap-3 text-sm leading-7 text-slate-800">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                <span>{priority}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {payload.learningSignals.length || payload.validatedEvidence.length ? (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">LEARNING PATTERNS</p>
          <h2 className="mt-1 text-xl font-bold text-[#0a235c]">What we noticed</h2>
          {payload.learningSignals.length ? <ul className="mt-4 space-y-2">{payload.learningSignals.map((item, index) => <li key={index} className="text-sm leading-7 text-slate-700">{item}</li>)}</ul> : null}
          {payload.validatedEvidence.length ? <ul className="mt-3 space-y-2">{payload.validatedEvidence.map((item, index) => <li key={index} className="text-sm leading-7 text-slate-600">{item}</li>)}</ul> : null}
        </section>
      ) : null}

      {payload.teacherInsight ? (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">INSIGHT</p>
          <h2 className="mt-1 text-xl font-bold text-[#0a235c]">A useful learning insight</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">{payload.teacherInsight}</p>
        </section>
      ) : null}

      {payload.nextAction ? (
        <section className="rounded-3xl border border-blue-200 bg-blue-50 p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">NEXT STEP</p>
          <p className="mt-2 text-base font-semibold leading-7 text-[#0a235c]">{payload.nextAction}</p>
          {payload.nextVerification ? <p className="mt-3 text-sm leading-7 text-slate-700">{payload.nextVerification}</p> : null}
        </section>
      ) : null}

      {payload.vocabulary.length ? (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-[#0a235c]">Useful vocabulary</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {payload.vocabulary.map((item, index) => (
              <article key={index} className="rounded-2xl bg-slate-50 p-4">
                <p className="font-semibold text-[#0a235c]">{item.term}</p>
                {item.meaning ? <p className="mt-1 text-sm leading-6 text-slate-600">{item.meaning}</p> : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {payload.grammarCorrections.length ? (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-[#0a235c]">Language to practise</h2>
          <ul className="mt-4 space-y-3">
            {payload.grammarCorrections.map((item, index) => (
              <li key={index} className="rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700">
                <span className="font-semibold text-[#0a235c]">{item.item}</span>
                {item.correction ? <span> → {item.correction}</span> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  )
}
