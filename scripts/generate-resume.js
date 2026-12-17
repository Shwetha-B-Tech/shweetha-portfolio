import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { jsPDF } from 'jspdf'
import { profile } from '../src/data/profile.js'
import { projects } from '../src/data/projects.js'
import { skillGroups } from '../src/data/skills.js'

const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'letter' })
const pageWidth = doc.internal.pageSize.getWidth()
const pageHeight = doc.internal.pageSize.getHeight()
const margin = 44
const contentWidth = pageWidth - margin * 2
let cursorY = 116

doc.setProperties({
  title: 'Shweetha B - Resume',
  author: 'Shweetha B',
  subject: 'Python Full Stack Developer',
})

doc.setTextColor(0, 0, 0)
doc.setFont('helvetica', 'bold')
doc.setFontSize(18)
doc.text('Shweetha B', margin, 39)
doc.setFontSize(10)
doc.text('PYTHON FULL STACK DEVELOPER | SOFTWARE ENGINEER', margin, 59)

doc.setFont('helvetica', 'normal')
doc.setFontSize(9)
doc.text(profile.location, margin, 79)
let contactX = margin + doc.getTextWidth(profile.location) + 12
doc.text('|', contactX, 79)
contactX += 12
doc.text(profile.email, contactX, 79)

doc.setFontSize(8.6)
const linkedinText = 'linkedin.com/in/shweetha-b-60a705221'
const githubText = 'github.com/Shwetha-B-Tech'
doc.text(linkedinText, margin, 96)
contactX = margin + doc.getTextWidth(linkedinText) + 14
doc.text('|', contactX, 96)
contactX += 14
doc.text(githubText, contactX, 96)

function ensureSpace(height) {
  if (cursorY + height > pageHeight - margin) {
    doc.addPage()
    cursorY = margin
  }
}

function addSectionHeading(title) {
  ensureSpace(25)
  cursorY += 2
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10.5)
  doc.setTextColor(0, 0, 0)
  doc.text(title.toUpperCase(), margin, cursorY)
  cursorY += 16
}

function addParagraph(text, { fontSize = 9.2, leading = 12, after = 3 } = {}) {
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(fontSize)
  doc.setTextColor(0, 0, 0)
  const lines = doc.splitTextToSize(text, contentWidth)
  ensureSpace(lines.length * leading + after)
  for (const line of lines) {
    doc.text(line, margin, cursorY)
    cursorY += leading
  }
  cursorY += after
}

function addBullet(text) {
  const indent = 13
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(0, 0, 0)
  const lines = doc.splitTextToSize(text, contentWidth - indent)
  ensureSpace(lines.length * 11.5 + 2)
  doc.text('-', margin + 2, cursorY)
  for (const [index, line] of lines.entries()) {
    doc.text(line, margin + indent, cursorY)
    if (index < lines.length - 1) cursorY += 11.5
  }
  cursorY += 13
}

function addRoleHeading(title, period) {
  ensureSpace(18)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9.5)
  doc.setTextColor(0, 0, 0)
  doc.text(`${title} | ${profile.company} | ${period}`, margin, cursorY)
  cursorY += 14
}

addSectionHeading('Professional Summary')
addParagraph(
  'Software Engineer with 4 years of experience building backend applications and REST APIs, now expanding into full-stack development. Experienced with Python, Django, Django REST Framework, PostgreSQL, authentication, role-based access control and query optimization. Since January 2026, developing reusable React.js interfaces and integrating them with backend APIs.',
  { fontSize: 9.2, leading: 12 },
)

addSectionHeading('Technical Skills')
for (const group of skillGroups) {
  addParagraph(`${group.category}: ${group.skills.join(', ')}`, {
    fontSize: 9,
    leading: 11,
    after: 2,
  })
}

addSectionHeading('Professional Experience')
addRoleHeading('Software Engineer', 'January 2024 - Present')
addParagraph(
  'Developing and maintaining web applications, initially focused on backend engineering and gradually expanding into full-stack development.',
  { fontSize: 9, leading: 11, after: 2 },
)
addBullet('Develop and maintain REST APIs using Python, Django and Django REST Framework; implement business logic, database operations, authentication and role-based access control.')
addBullet('Work with PostgreSQL and optimize queries to improve application performance.')
addBullet('Since January 2026, build interactive, reusable React.js interfaces, integrate frontend components with backend APIs, and deliver end-to-end application features.')
addBullet('Collaborate with the engineering team using Git, GitHub and GitHub Actions.')

addRoleHeading('Trainee Software Engineer', '2023 - December 2023')
addParagraph('Started my professional journey with a focus on backend development.', {
  fontSize: 9,
  leading: 11,
  after: 2,
})
addBullet('Developed REST APIs and backend business logic using Python, Django and Django REST Framework, with PostgreSQL database operations.')
addBullet('Worked on authentication and role-based access control; gained practical experience in backend development and API integration.')

addSectionHeading('Selected Projects')
for (const project of projects) {
  addBullet(
    `${project.title} (Portfolio concept - in development): ${project.description} Technologies: ${project.technologies.join(', ')}.`,
  )
}

addSectionHeading('Education')
addParagraph('Master of Computer Applications (MCA) | Vignan University | 2025', {
  fontSize: 9,
  leading: 12,
  after: 2,
})
addParagraph('Bachelor of Computer Applications (BCA) | PES Institute of Advanced Management Studies | 2022', {
  fontSize: 9,
  leading: 12,
  after: 2,
})

addSectionHeading('Career Interests')
addParagraph('Python Backend Developer | Python Full Stack Developer', {
  fontSize: 9.2,
  leading: 12,
  after: 0,
})

const outputPath = resolve('public', 'resume.pdf')
writeFileSync(outputPath, Buffer.from(doc.output('arraybuffer')))
console.log(`Generated ${outputPath} (${doc.getNumberOfPages()} page${doc.getNumberOfPages() === 1 ? '' : 's'}).`)
