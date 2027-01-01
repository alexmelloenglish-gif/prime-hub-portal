import type { Metadata } from 'next'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { GustavoJourneyCheckIn } from '@/components/journey/gustavo-journey-check-in'
import { accountIdentityFromSession, resolveAuthorizedLearnerRelation } from '@/lib/learner-account-resolution'
import { authOptions } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'Gustavo • My English Journey Check-In | Prime Digital Hub',
  description: 'Learner self-awareness check-in.',
  robots: { index: false, follow: false, nocache: true },
}

export default async function GustavoJourneyCheckInPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    redirect('/login?callbackUrl=%2Fjourney%2Fgustavo-5-lessons-7q4m9%2Fcheck-in')
  }

  const account = accountIdentityFromSession(session.user)
  const learnerAccess = account
    ? await resolveAuthorizedLearnerRelation({
        account,
        requestedStudentId: 'stu_4c4da6c04ac4',
      })
    : null

  if (learnerAccess?.status !== 'AUTHORIZED' || learnerAccess.relation.relationType !== 'LEARNER_SELF') {
    return (
      <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-12 text-slate-900">
        <h1 className="text-2xl font-black">Check-In do aluno</h1>
        <p className="mt-4 text-base leading-7 text-slate-700">
          Esta autoavaliação registra a percepção do próprio aluno. Entre com a conta do aluno para responder.
          Uma conta de responsável pode acompanhar a jornada, mas não pode responder em nome dele.
        </p>
      </main>
    )
  }

  return <GustavoJourneyCheckIn />
}
