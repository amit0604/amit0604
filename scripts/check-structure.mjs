import { existsSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = process.cwd()

const required = [
  'package.json',
  'vite.config.ts',
  'index.html',
  'src/main.tsx',
  'src/App.tsx',
  'src/index.css',
  'src/data/content.ts',
  'src/components/Hero.tsx',
  'src/components/Work.tsx',
  'src/components/About.tsx',
  'src/components/Contact.tsx',
  'public/avatar.png',
  '.github/workflows/ci.yml',
  '.github/workflows/cd.yml',
]

const banned = ['src/App.css']

const errors = []

for (const path of required) {
  if (!existsSync(join(root, path))) {
    errors.push(`Missing required path: ${path}`)
  }
}

for (const path of banned) {
  if (existsSync(join(root, path))) {
    errors.push(`Unexpected path (remove or relocate): ${path}`)
  }
}

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === 'dist' || entry === '.git') continue
    const full = join(dir, entry)
    const rel = relative(root, full).replaceAll('\\', '/')
    if (statSync(full).isDirectory()) {
      walk(full)
      continue
    }
    if (rel.startsWith('src/') && !/\.(tsx?|css|svg|png|jpg|jpeg|webp)$/i.test(rel)) {
      errors.push(`Unexpected source file type: ${rel}`)
    }
  }
}

walk(join(root, 'src'))

if (errors.length) {
  console.error('Structure check failed:\n' + errors.map((e) => ` - ${e}`).join('\n'))
  process.exit(1)
}

console.log(`Structure check passed (${required.length} required paths).`)
