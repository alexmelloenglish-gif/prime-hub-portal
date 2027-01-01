import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const component = fs.readFileSync(path.join(root, 'components/dashboard/young-learner-journey-dashboard.tsx'), 'utf8')
const gustavoRoute = fs.readFileSync(path.join(root, 'app/journey/gustavo-5-lessons-7q4m9/page.tsx'), 'utf8')

assert.match(component, /export type JourneyPresentationConfig/)
assert.match(component, /presentation\?: JourneyPresentationConfig/)
assert.match(component, /report\.status === 'published' && report\.contentStatus === 'published'/)
assert.match(component, /Nenhum Class Report publicado está disponível/)
assert.match(component, /Hi, \{learnerName\}!/)
assert.doesNotMatch(component, /w-\[58%\]/)
assert.doesNotMatch(component, /Gustavo|Carol|Guilherme|gustavo-5-lessons-7q4m9\/check-in|I don.t|large intestine/i)
assert.match(gustavoRoute, /gustavoJourneyPresentation/)
assert.match(gustavoRoute, /journeyHref: '\/journey\/gustavo-5-lessons-7q4m9\/check-in'/)
assert.match(gustavoRoute, /journeyActionLabel: 'CHECK-IN DO ALUNO'/)
assert.match(gustavoRoute, /journeyActionNote:/)
assert.match(gustavoRoute, /realEvidence:/)

console.log('Young learner journey presentation neutrality: PASS (shared layout has no learner-specific narrative; Gustavo config remains route-scoped)')
