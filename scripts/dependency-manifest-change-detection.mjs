import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const DEPENDENCY_SECTIONS = [
  'dependencies',
  'devDependencies',
  'optionalDependencies',
  'peerDependencies',
  'peerDependenciesMeta',
  'overrides',
  'resolutions',
  'bundledDependencies',
]

function stable(value) {
  if (Array.isArray(value)) return value.map(stable)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]))
  }
  return value
}

export function hasDependencyManifestChange({ changedFiles, basePackage, headPackage }) {
  if (changedFiles.includes('package-lock.json')) return true
  if (!changedFiles.includes('package.json')) return false
  const project = (manifest) => Object.fromEntries(
    DEPENDENCY_SECTIONS.map((key) => [key, manifest?.[key] ?? null]),
  )
  return JSON.stringify(stable(project(basePackage))) !== JSON.stringify(stable(project(headPackage)))
}

function main() {
  const [baseSha, headSha] = process.argv.slice(2)
  if (!baseSha || !headSha) {
    throw new Error('Usage: node dependency-manifest-change-detection.mjs <base-sha> <head-sha>')
  }
  const changedFiles = execFileSync('git', ['diff', '--name-only', baseSha, headSha], { encoding: 'utf8' })
    .split(/\r?\n/)
    .filter(Boolean)
  const basePackage = JSON.parse(execFileSync('git', ['show', `${baseSha}:package.json`], { encoding: 'utf8' }))
  const headPackage = JSON.parse(readFileSync(path.resolve('package.json'), 'utf8'))
  process.stdout.write(hasDependencyManifestChange({ changedFiles, basePackage, headPackage }) ? 'true\n' : 'false\n')
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()
