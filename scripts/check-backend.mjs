import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const outDir = mkdtempSync(join(tmpdir(), 'stylequest-backend-'))

try {
  execFileSync('bun', ['build', 'backend/src/index.ts', '--outdir', outDir, '--target', 'bun'], {
    stdio: 'inherit',
  })
} finally {
  rmSync(outDir, { recursive: true, force: true })
}
