import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const ROOT_FILES = ['package.json', 'tsconfig.backend.json', '.prettierrc']
const SCAN_DIRS = ['content', 'src-tauri']
const IGNORED_SEGMENTS = new Set(['target', 'gen', 'node_modules'])

/**
 * Recursively collects JSON file paths inside the given directory.
 */
function collectJsonFiles(dir) {
  const results = []
  for (const entry of readdirSync(dir)) {
    if (IGNORED_SEGMENTS.has(entry)) continue
    const fullPath = join(dir, entry)
    const stats = statSync(fullPath)
    if (stats.isDirectory()) {
      results.push(...collectJsonFiles(fullPath))
    } else if (entry.endsWith('.json')) {
      results.push(fullPath)
    }
  }
  return results
}

const files = [...ROOT_FILES, ...SCAN_DIRS.flatMap((dir) => collectJsonFiles(dir))]

for (const file of files) {
  const raw = readFileSync(file, 'utf8')
  JSON.parse(raw)
}

console.log(`Validated ${files.length} JSON files.`)
