import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const dir = path.resolve('src')

function walk(d) {
  fs.readdirSync(d).forEach(f => {
    const p = path.join(d, f)
    if (fs.statSync(p).isDirectory()) walk(p)
    else if (f.endsWith('.js')) {
      let c = fs.readFileSync(p, 'utf8')
      if (c.includes('.jpeg')) {
        c = c.replace(/\.jpeg/g, '.webp')
        fs.writeFileSync(p, c)
        console.log('Updated: ' + p)
      }
    }
  })
}

walk(dir)
console.log('Done.')
