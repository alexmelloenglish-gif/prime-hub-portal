import type { Metadata } from 'next'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { YoungLearnerJourneyDashboard } from '@/components/dashboard/young-learner-journey-dashboard'
import { authOptions } from '@/lib/auth'
import { getStudentDashboardState } from '@/lib/student-data'

const GUSTAVO_STUDENT_ID = 'stu_4c4da6c04ac4'

export const metadata: Metadata = {
  title: 'Learner Family Journey | Prime Digital Hub',
  description: 'Authorized family learning journey view.',
  robots: { index: false, follow: false, nocache: true },
}

export default async function GustavoFamilyJourneyPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    redirect('/login?callbackUrl=%2Fjourney%2Fgustavo-5-lessons-7q4m9')
  }

  const studentState = await getStudentDashboardState(session.user)
  if (!studentState.hasAccess || !studentState.student || studentState.student.studentId !== GUSTAVO_STUDENT_ID) {
    redirect('/pending-access')
  }

  return <YoungLearnerJourneyDashboard student={studentState.student} familyMode />
}
