import fs from 'fs'
import path from 'path'

const files = [
  'src/pages/HomePage.jsx',
  'src/pages/AboutPage.jsx',
  'src/pages/ServicesPage.jsx',
  'src/pages/ClientsPage.jsx',
  'src/pages/CertificatesPage.jsx',
  'src/pages/BlogPage.jsx',
  'src/pages/BlogDetailPage.jsx',
  'src/pages/WhyChoosePage.jsx',
  'src/components/services/ServiceDetailLayout.jsx',
]

for (const rel of files) {
  const file = path.resolve(rel)
  let content = fs.readFileSync(file, 'utf8')
  content = content.replace(
    /import ContactCTA from ['"][^'"]+['"]\r?\n/g,
    '',
  )
  content = content.replace(
    /\r?\n\s*<ScrollReveal[^>]*>\s*\r?\n\s*<ContactCTA\s*\/>\s*\r?\n\s*<\/ScrollReveal>/g,
    '',
  )
  content = content.replace(/\r?\n\s*<ContactCTA\s*\/>/g, '')
  fs.writeFileSync(file, content)
  console.log('cleaned', rel)
}
