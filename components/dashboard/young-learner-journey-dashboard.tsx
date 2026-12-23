import {
  BookOpen,
  Brain,
  CalendarDays,
  CheckCircle2,
  Compass,
  MessageCircle,
  Microscope,
  RefreshCw,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react'
import type { StudentDashboardData } from '@/lib/student-data'

const progressIcons = [MessageCircle, RefreshCw, Brain, CheckCircle2, Sparkles, Microscope]

type Props = { student: StudentDashboardData; familyMode?: boolean }\n\nexport function YoungLearnerJourneyDashboard({ student, familyMode = false }: Props) {
  const projection = student.canonicalProjection
  const firstName = student.studentName.trim().split(/\s+/)[0] || student.studentName
  const attended = student.attendanceOverview.filter((lesson) => lesson.status === 'present')
  const publishedReports = student.classReports.filter(
    (report) => report.status === 'published' && report.contentStatus === 'published',
  )
  const objective = projection.currentState.objective.value

  return (
    <main className="min-h-screen bg-[#f7fbff] text-[#0b2c5c]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#eef7ff] via-white to-[#fff2f3]">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-[#e60023]/10 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-[#0057b8]/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-6 sm:px-6 md:py-10">
          <div className="mb-6 flex items-center justify-between gap-4">
            <img src="/brand/prime-digital-hub-full-transparent.png" alt="Prime Digital Hub" className="h-auto w-40 sm:w-52" />
            <div className="rounded-full border border-blue-200 bg-white/90 px-4 py-2 text-xs font-bold text-[#0b2c5c] shadow-sm">
              {attended.length} aulas concluídas
            </div>
          </div>

          <div className="grid items-center gap-7 lg:grid-cols-[1.25fr_.75fr]">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#e60023]">{familyMode ? 'Family Journey' : 'My English Journey'}</p>
              <h1 className="mt-3 max-w-4xl text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
                {familyMode ? `A jornada de ${student.studentName}` : `Hi, ${firstName}! 👋`}
                <span className="mt-2 block text-[#0057b8]">{familyMode ? 'O caminho de aprendizagem até aqui.' : 'Olha a sua jornada com o inglês.'}</span>
              </h1>
              <p className="mt-5 max-w-3xl text-base font-medium leading-7 text-slate-700 sm:text-lg">
                {familyMode
                  ? 'Esta visão reúne experiências registradas nas aulas, direção de aprendizagem e próximos passos confirmados pelo professor.'
                  : 'Aqui você encontra experiências reais das aulas, o que está sendo desenvolvido e os próximos passos registrados pelo professor.'}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-[#0b2c5c] shadow-sm">
                  <CalendarDays className="h-4 w-4 text-[#0057b8]" />
                  {student.attendanceRate}
                </div>
                <div className="inline-flex items-center gap-2 rounded-2xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-[#0b2c5c] shadow-sm">
                  <Trophy className="h-4 w-4 text-[#0057b8]" />
                  {student.currentLevel} → {student.targetLevel}
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm">
              <div className="rounded-[34px] border border-blue-200 bg-[#0b2c5c] p-6 text-white shadow-2xl">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                    <Compass className="h-8 w-8 text-cyan-200" />
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-extrabold text-blue-100">YOUR DIRECTION</span>
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-blue-200">WHERE I AM NOW</p>
                <p className="mt-2 text-2xl font-black">{student.currentLevel}</p>
                <p className="mt-3 text-sm leading-6 text-blue-100">
                  Seu próximo objetivo é {student.targetLevel}. O caminho é construído a partir das experiências e evidências das aulas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-9 sm:px-6">
        {projection.whatChanged ? (
          <section className="grid gap-4 md:grid-cols-3">
            <article className="rounded-[28px] border border-blue-200 bg-white p-5 shadow-sm md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-[#0057b8]">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-[#0057b8]">WHAT CHANGED?</p>
                  <h2 className="text-xl font-black">O que merece atenção na sua jornada</h2>
                </div>
              </div>
              <h3 className="mt-5 text-2xl font-black leading-tight text-[#0b2c5c]">{projection.whatChanged.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-700">{projection.whatChanged.summary}</p>
            </article>
            <article className="rounded-[28px] bg-[#e60023] p-5 text-white shadow-lg shadow-red-100">
              <Compass className="h-8 w-8" />
              <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-red-100">YOUR DIRECTION</p>
              <h2 className="mt-2 text-2xl font-black">Para onde estamos indo?</h2>
              <p className="mt-3 text-sm leading-7 text-red-50">{objective || 'A direção será apresentada quando estiver confirmada.'}</p>
            </article>
          </section>
        ) : (
          <section className="rounded-[28px] border border-blue-200 bg-white p-6">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#0057b8]">YOUR DIRECTION</p>
            <h2 className="mt-2 text-2xl font-black">Sua jornada continua sendo construída.</h2>
            <p className="mt-3 text-sm leading-7 text-slate-700">Ainda não há uma atualização de aprendizagem confirmada para destacar aqui.</p>
          </section>
        )}

        <section>
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#e60023]">YOUR LEARNING POWERS</p>
              <h2 className="mt-1 text-3xl font-black">O que está sendo desenvolvido</h2>
            </div>
            <span className="hidden rounded-full bg-blue-100 px-4 py-2 text-xs font-bold text-[#0057b8] sm:inline">Learning is more than a level</span>
          </div>
          {student.progressTracker.length ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {student.progressTracker.map((item, index) => {
                const Icon = progressIcons[index % progressIcons.length]
                return (
                  <article key={item.id} className="group rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eef7ff] text-[#0057b8]"><Icon className="h-5 w-5" /></div>
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-blue-800">{item.status}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-black">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.insight}</p>
                  </article>
                )
              })}
            </div>
          ) : (
            <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">Os registros de desenvolvimento aparecerão aqui quando estiverem disponíveis.</p>
          )}
        </section>

        <section className="rounded-[32px] border border-blue-200 bg-gradient-to-br from-[#0b2c5c] to-[#0057b8] p-5 text-white shadow-xl md:p-7">
          <div className="flex items-center gap-3">
            <CalendarDays className="h-6 w-6 text-cyan-200" />
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">{attended.length} LESSONS</p>
              <h2 className="text-2xl font-black">Sua história até aqui</h2>
            </div>
          </div>
          {attended.length ? (
            <div className="mt-6 grid gap-3">
              {attended.map((lesson, index) => (
                <article key={lesson.id} className="grid gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 sm:grid-cols-[54px_1fr]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-lg font-black text-[#0b2c5c]">{index + 1}</div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-black">{lesson.title}</h3>
                      <span className="rounded-full bg-emerald-300/20 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-emerald-100">attended</span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-blue-200">{lesson.date}</p>
                    <p className="mt-2 text-sm leading-6 text-blue-50">{lesson.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-5 text-sm text-blue-100">Ainda não há aulas concluídas registradas.</p>
          )}
        </section>

        <section className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <article className="rounded-[30px] border border-emerald-200 bg-emerald-50 p-6">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-7 w-7 text-emerald-700" />
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-700">LESSON RECORDS</p>
                <h2 className="text-2xl font-black">O que aconteceu nas aulas</h2>
              </div>
            </div>
            {publishedReports.length ? (
              <div className="mt-5 grid gap-3">
                {publishedReports.slice(-3).reverse().map((report) => (
                  <div key={report.id} className="rounded-2xl bg-white p-4 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{report.date}</p>
                    <h3 className="mt-2 text-lg font-black text-[#0b2c5c]">{report.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{report.summary}</p>
                    {report.focus.length ? <p className="mt-2 text-xs leading-5 text-slate-500">{report.focus.join(' • ')}</p> : null}
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-5 text-sm text-slate-600">Os relatórios publicados aparecerão aqui quando estiverem disponíveis.</p>
            )}
          </article>

          <article className="rounded-[30px] border border-violet-200 bg-violet-50 p-6">
            <div className="flex items-center gap-3">
              <Target className="h-7 w-7 text-violet-700" />
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-violet-700">WHAT MATTERS NOW</p>
                <h2 className="text-2xl font-black">Próximos passos</h2>
              </div>
            </div>
            {projection.priorities.length ? (
              <div className="mt-5 space-y-3">
                {projection.priorities.map((priority, index) => (
                  <div key={priority.id} className="rounded-2xl bg-white p-4 shadow-sm">
                    <div className="flex gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-700 text-xs font-black text-white">{index + 1}</span>
                      <div>
                        <h3 className="font-black">{priority.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-600">{priority.why}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-5 text-sm text-slate-600">Os próximos passos serão apresentados quando houver confirmação docente.</p>
            )}
          </article>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          <article className="rounded-[30px] border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <BookOpen className="h-6 w-6 text-[#0057b8]" />
              <h2 className="text-2xl font-black">{student.grammarOverview.title}</h2>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600">{student.grammarOverview.summary}</p>
            {student.grammarOverview.focusPoints.length ? (
              <div className="mt-4 space-y-2">
                {student.grammarOverview.focusPoints.slice(0, 6).map((point) => (
                  <div key={point} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700">{point}</div>
                ))}
              </div>
            ) : null}
          </article>

          <article className="rounded-[30px] border border-blue-200 bg-[#eef7ff] p-6">
            <div className="flex items-center gap-3">
              <Brain className="h-6 w-6 text-[#0057b8]" />
              <h2 className="text-2xl font-black">What comes next?</h2>
            </div>
            {projection.nextAction ? (
              <>
                <h3 className="mt-4 text-xl font-black">{projection.nextAction.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-700">{projection.nextAction.description}</p>
              </>
            ) : (
              <p className="mt-4 text-sm leading-7 text-slate-700">A próxima atividade aparecerá aqui quando estiver confirmada.</p>
            )}
            <div className="mt-5 rounded-2xl border border-blue-200 bg-white p-4">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-[#0057b8]">THE BIG IDEA</p>
              <p className="mt-2 text-sm font-bold leading-6 text-[#0b2c5c]">Cada aula contribui para a história. Nem toda aula precisa terminar em uma nova fase.</p>
            </div>
          </article>
        </section>
        {familyMode ? (
          <section className="rounded-[30px] border border-slate-200 bg-white p-6">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#e60023]">FOR THE FAMILY</p>
            <h2 className="mt-2 text-2xl font-black">Como ler esta jornada</h2>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              Esta leitura conecta experiências e evidências registradas, sem transformar cada aula em uma nota ou presumir uma evolução linear. A interpretação pedagógica e as decisões de aprendizagem continuam sob responsabilidade do professor.
            </p>
          </section>
        ) : null}
      </div>
    </main>
  )
}
