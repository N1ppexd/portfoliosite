// Runs after `vite build`. Puts a plain version of the page content inside #root,
// so visitors, crawlers and tools without JavaScript can read it.
// React replaces it with the real page as soon as it starts.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { render } from './dist-ssr/static-page.js'

const file = 'dist/index.html'
const marker = '<div id="root"></div>'
const template = readFileSync(file, 'utf8')
if (!template.includes(marker)) throw new Error('Root element not found in dist/index.html')

writeFileSync(file, template.replace(marker, () => `<div id="root">${render()}</div>`))
rmSync('dist-ssr', { recursive: true, force: true })
