import fs from 'fs'
import path from 'path'

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else if (/\.(jsx|js|css)$/.test(entry.name)) out.push(full)
  }
  return out
}

const files = walk(path.resolve('src'))
let updated = 0

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8')
  const original = content

  // Opacity variants first: bg-[#C9A227]/20 -> bg-pc-green/20
  content = content.replace(
    /(bg|text|border|from|to|via|outline|ring|fill|stroke|decoration)-\[#C9A227\]\/(\d+)/g,
    '$1-pc-green/$2',
  )
  content = content.replace(
    /(hover|group-hover|focus):(bg|text|border|from|to|via)-\[#C9A227\]\/(\d+)/g,
    '$1:$2-pc-green/$3',
  )
  content = content.replace(
    /(hover|group-hover|focus):(bg|text|border|from|to|via)-\[#C9A227\]/g,
    '$1:$2-pc-green',
  )
  content = content.replace(
    /(bg|text|border|from|to|via|outline|ring|fill|decoration)-\[#C9A227\]/g,
    '$1-pc-green',
  )
  content = content.replaceAll('border-t-[#C9A227]', 'border-t-pc-green')
  content = content.replaceAll('stroke="#C9A227"', 'stroke="var(--color-pc-green)"')
  content = content.replaceAll(
    'shadow-[0_0_15px_#C9A227]',
    'shadow-[0_0_15px_var(--color-pc-green)]',
  )
  content = content.replaceAll(
    'shadow-[0_0_10px_#C9A227]',
    'shadow-[0_0_10px_var(--color-pc-green)]',
  )

  if (content !== original) {
    fs.writeFileSync(file, content)
    updated += 1
  }
}

console.log(`updated ${updated} files`)
const leftover = []
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8')
  if (content.includes('#C9A227') || content.includes('#00AD3A') || content.includes('#00ad3a')) {
    leftover.push(path.relative(process.cwd(), file))
  }
}
console.log('leftover files:', leftover)
