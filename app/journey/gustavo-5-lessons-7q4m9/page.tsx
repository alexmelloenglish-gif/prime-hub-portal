import type { Metadata } from 'next'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import gustavoProfile from '@/data/students/carolvdrummond-gmail-com.firestore.json'
import {
  YoungLearnerJourneyDashboard,
  type JourneyPresentationConfig,
} from '@/components/dashboard/young-learner-journey-dashboard'
import { parseStudentDocument } from '@/lib/student-data'
import { authOptions } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'Gustavo • My English Journey | Prime Digital Hub',
  description: 'Family learning journey view for Gustavo.',
  robots: { index: false, follow: false, nocache: true },
}

const gustavoJourneyPresentation: JourneyPresentationConfig = {
  journeyHref: '/journey/gustavo-5-lessons-7q4m9/check-in',
  familyViewerLabel: 'Family Journey View • Carol & Guilherme',
  learnerName: 'Gustavo',
  selfReflectionTitle: 'Gustavo, o que VOCÊ acha da sua jornada?',
  realEvidence: [
    { label: 'You noticed & repaired', statement: '“I don’t...” → “No, I didn’t.”', detail: 'Você percebeu que a pergunta estava no passado e tentou de novo.' },
    { label: 'You reused language', statement: 'went • drank • did • didn’t', detail: 'Palavras e estruturas voltaram em novas situações, não apenas no exercício em que apareceram.' },
    { label: 'English became a tool', statement: '“The large intestine absorbs water.”', detail: 'Você usou inglês para chegar até um conhecimento de Science — não só para “estudar inglês”.' },
  ],
  familyCopy: {
    heading: 'Carol & Guilherme: o que esta leitura significa?',
    body: 'Este painel não transforma cada aula em uma nota nem força uma narrativa de avanço linear. Ele reúne episódios reais, tentativas, apoios, retornos, autocorreções e conexões para tornar a jornada mais visível. O objetivo é que Gustavo desenvolva inglês e, ao mesmo tempo, fique cada vez melhor em observar como ele próprio aprende.',
  },
}

export default async function GustavoFamilyJourneyPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    redirect('/login?callbackUrl=%2Fjourney%2Fgustavo-5-lessons-7q4m9')
  }

  const student = parseStudentDocument(
    gustavoProfile as unknown as Record<string, unknown>,
    gustavoProfile.studentEmail,
    gustavoProfile.studentName
  )

  return <YoungLearnerJourneyDashboard student={student} publicMode presentation={gustavoJourneyPresentation} />
}
