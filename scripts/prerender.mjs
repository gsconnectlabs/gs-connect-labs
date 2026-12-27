import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

const rootDir = process.cwd()
const distDir = path.join(rootDir, 'dist')
const ssrOutDir = path.join(rootDir, 'dist-ssr')
const viteBin = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js')

// Build the lightweight SSR bundle using the local Vite binary (zero extra dependencies).
execFileSync(process.execPath, [viteBin, 'build', '--ssr', 'src/entry-server.jsx', '--outDir', 'dist-ssr'], {
  cwd: rootDir,
  stdio: 'inherit',
})

try {
  const entryPath = path.join(ssrOutDir, 'entry-server.js')
  const { render } = await import(pathToFileURL(entryPath).href)
  const appHtml = render()

  const templatePath = path.join(distDir, 'index.html')
  const template = fs.readFileSync(templatePath, 'utf8')
  const rootMarker = '<div id="root"></div>'

  if (!template.includes(rootMarker)) {
    throw new Error('Could not find empty <div id="root"></div> marker in dist/index.html')
  }

  const finalHtml = template.replace(rootMarker, `<div id="root">${appHtml}</div>`)
  fs.writeFileSync(templatePath, finalHtml, 'utf8')
  console.log(`Prerendered dist/index.html (${appHtml.length.toLocaleString()} chars injected into #root)`)
} finally {
  fs.rmSync(ssrOutDir, { recursive: true, force: true })
}
