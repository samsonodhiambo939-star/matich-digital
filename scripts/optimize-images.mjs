import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const publicDir = 'C:\\Users\\samso\\OneDrive\\Documents\\matich website\\public'
const files = fs.readdirSync(publicDir).filter(f => f.endsWith('.jpeg') || f.endsWith('.jpg'))

async function optimize() {
  for (const file of files) {
    const inputPath = path.join(publicDir, file)
    const name = file.replace(/\.(jpeg|jpg)$/i, '')
    const webpPath = path.join(publicDir, `${name}.webp`)

    const { size } = fs.statSync(inputPath)
    console.log(`${file} — ${(size / 1024).toFixed(0)}KB`)

    await sharp(inputPath)
      .resize(400, 400, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(webpPath)

    const webpSize = fs.statSync(webpPath).size
    console.log(`  → ${name}.webp — ${(webpSize / 1024).toFixed(0)}KB (${Math.round((1 - webpSize / size) * 100)}% smaller)`)
  }
  console.log('\nDone!')
}

optimize().catch(console.error)
