import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const studentData = fs.readFileSync(path.join(root, 'lib/student-data.ts'), 'utf8')
const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const route = fs.readFileSync(path.join(root, 'app/api/admin/firestore-auth-check/route.ts'), 'utf8')

for (const forbidden of ['firebase-admin/firestore', '@/lib/firebase-admin', 'getFirebaseFirestore', 'isFirebaseConfigured']) {
  if (studentData.includes(forbidden)) throw new Error(`Dashboard student-data still references Firebase runtime: ${forbidden}`)
}
if (fs.existsSync(path.join(root, 'lib/firebase-admin.ts'))) {
  throw new Error('Deprecated Firebase Admin dashboard adapter must not exist')
}
if (!route.includes('FIRESTORE_RUNTIME_FROZEN') || !route.includes('status: 410')) {
  throw new Error('Legacy Firestore diagnostic endpoint must remain an explicit frozen/410 response')
}
if (!packageJson.dependencies['firebase-admin']) {
  throw new Error('firebase-admin is retained for the isolated legacy maintenance script until separately retired')
}
console.log('Firebase dashboard runtime self-test: PASS (dashboard path is Firebase-free; legacy maintenance dependency remains isolated)')
