import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { findRawHexViolations, type ScannedFile } from '../lib/noRawHex'

const REPO_ROOT = resolve(import.meta.dirname, '..', '..')
const SRC_DIR = join(REPO_ROOT, 'src')
const SCANNABLE_EXTENSIONS = ['.ts', '.tsx']
const ROOT_CONFIG_FILES = ['tailwind.config.ts', 'vite.config.ts', 'vitest.config.ts']

// Test files are excluded from the guard's own scan target: they legitimately
// contain "#hex"-shaped fixture strings to prove the guard's detection logic
// works (see noRawHex.test.ts) — that is fixture DATA, not a hardcoded style
// value in production/component code, which is what this guard exists to
// catch. The allow-list stays exactly two production files (design D2/D-brand
// intent); excluding *.test.ts(x) from the scan is a separate, orthogonal
// rule and does not expand that allow-list.
function isTestFile(entry: string): boolean {
  return /\.test\.tsx?$/.test(entry)
}

function collectFilesRecursively(dir: string): string[] {
  const entries = readdirSync(dir)
  const files: string[] = []

  for (const entry of entries) {
    const fullPath = join(dir, entry)
    const stats = statSync(fullPath)
    if (stats.isDirectory()) {
      files.push(...collectFilesRecursively(fullPath))
    } else if (
      SCANNABLE_EXTENSIONS.includes(entry.slice(entry.lastIndexOf('.'))) &&
      !isTestFile(entry)
    ) {
      files.push(fullPath)
    }
  }

  return files
}

function toScannedFile(absolutePath: string): ScannedFile {
  return {
    path: absolutePath.slice(REPO_ROOT.length + 1).replace(/\\/g, '/'),
    content: readFileSync(absolutePath, 'utf8'),
  }
}

describe('no-raw-hex guard (brand-design-system spec)', () => {
  it('finds zero hex color literals outside the allow-listed source files', () => {
    const srcFiles = collectFilesRecursively(SRC_DIR).map(toScannedFile)
    const rootConfigFiles = ROOT_CONFIG_FILES.map((name) => join(REPO_ROOT, name)).map(
      toScannedFile,
    )

    const violations = findRawHexViolations([...srcFiles, ...rootConfigFiles])

    expect(violations).toEqual([])
  })
})
