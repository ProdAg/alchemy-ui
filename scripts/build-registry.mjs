// Builds a shadcn-style registry into public/r: registry.json and one <name>.json per item, each holding its files' text.
// Run: node scripts/build-registry.mjs   (Vercel runs it on every push)
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { execSync } from 'node:child_process'
const out = 'public/r'
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true })
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
const file = (path, type) => ({ path, type, content: readFileSync(path, 'utf8') })
const sha = process.env.VERCEL_GIT_COMMIT_SHA ?? (() => { try { return execSync('git rev-parse HEAD').toString().trim() } catch { return 'local' } })()
const msg = process.env.VERCEL_GIT_COMMIT_MESSAGE ?? (() => { try { return execSync('git log -1 --format=%s').toString().trim() } catch { return '' } })()
const items = [
  { name: 'tokens', type: 'registry:style', title: 'Tokens', description: 'Colours, type, space, radii, layers, motion and elevation as CSS variables.', files: [file('tokens.css', 'registry:style')] },
  { name: 'styles', type: 'registry:style', title: 'Interface styles', description: 'Every class of the alchemy-2 interface, built on the tokens.', registryDependencies: ['tokens'], files: [file('app.css', 'registry:style')] },
]
for (const dir of readdirSync('src/components').sort()) {
  const base = `src/components/${dir}/`
  const files = readdirSync(base).filter((f) => !f.includes('.stories.')).map((f) => file(base + f, f.endsWith('.css') ? 'registry:style' : 'registry:ui'))
  items.push({ name: kebab(dir), type: 'registry:ui', title: dir, registryDependencies: ['tokens'], files })
}
const meta = { version: sha.slice(0, 7), message: msg, builtAt: new Date().toISOString() }
for (const it of items) writeFileSync(`${out}/${it.name}.json`, JSON.stringify({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...it }, null, 1))
writeFileSync(`${out}/registry.json`, JSON.stringify({ $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'alchemy-ui', homepage: '', meta, items: items.map(({ files, ...rest }) => ({ ...rest, files: files.map(({ path, type }) => ({ path, type })) })) }, null, 1))
console.log(`registry: ${items.length} items, version ${meta.version}`)
