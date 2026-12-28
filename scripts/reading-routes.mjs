// Serve the React shell for direct Pages visits, including URLs shared outside the app.
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs'
const root = 'dist/reading'
const routes = readdirSync(root).filter(file => file.endsWith('.md'))
copyFileSync('dist/index.html', root + '/index.html')
for (const file of routes) {
  const dir = root + '/' + file.slice(0,-3)
  mkdirSync(dir, {recursive:true})
  copyFileSync('dist/index.html', dir + '/index.html')
}
