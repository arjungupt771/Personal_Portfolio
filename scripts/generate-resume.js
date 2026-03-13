const PDFDocument = require('pdfkit')
const fs = require('fs')
const path = require('path')

const outDir = path.join(__dirname, '..', 'public')
const outPath = path.join(outDir, 'resume.pdf')

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })

const doc = new PDFDocument({ size: 'A4', margin: 50 })
const stream = fs.createWriteStream(outPath)
doc.pipe(stream)

// Data (from user)
const data = {
  name: 'ARJUN GUPTA',
  email: 'arjungupta00704@gmail.com',
  linkedin: 'https://linkedin.com/in/arjun-gupta-7175ab252',
  github: 'https://github.com/arjungupt771',
  education: [
    {
      institution: 'Vellore Institute of Technology, Vellore',
      period: 'Sep 2022 — Jul 2026',
      degree: 'B.Tech — Information Technology',
    },
    {
      institution: 'Sarla Chopra DAV Public School, Noida, UP',
      period: 'Jan 2009 — Jul 2022',
      degree: 'High School',
    },
  ],
  experience: [
    {
      title: 'Software Intern',
      company: 'Team Computer Private Limited, Noida',
      period: 'May 2025 — Jun 2025',
      bullets: [
        'Developed a System Analysis Chatbot that provides comprehensive system insights and lists installed applications dynamically.',
      ],
    },
  ],
  projects: [
    {
      name: 'Big Integer',
      description:
        'Engineered a high-performance Big Integer library tailored for large-scale computations in fields such as cryptocurrency and space science, enabling accurate arithmetic operations beyond native data type limitations.',
    },
    {
      name: 'System Analysis Chatbot',
      description:
        'Engineered a system analysis chatbot that delivers comprehensive system insights and dynamically lists all applications installed on the device, enhancing real-time visibility and user accessibility.',
    },
    {
      name: 'Mercurio',
      description:
        'A finance dashboard platform that centralizes income and expense tracking and seamlessly integrates with multiple financial data sources.',
    },
    {
      name: 'AI Powered Code Enhancer',
      description:
        'Built an AI-powered code enhancement platform that detects bugs, code smells, and logical issues, and generates optimized fixes using LLM APIs (Gemini).',
    },
  ],
  skills: ['Java', 'Python', 'JavaScript', 'React', 'FastAPI', 'MySQL', 'Docker', 'Tableau', 'AI/ML (Basics)'],
}

// Header
doc.fontSize(20).font('Helvetica-Bold').text(data.name, { align: 'left' })

doc.moveDown(0.25)

// Contact row
doc.fontSize(10).font('Helvetica').fillColor('gray')
const contactLine = `${data.phone} | ${data.email} | LinkedIn: ${data.linkedin} | GitHub: ${data.github}`
doc.text(contactLine, { align: 'left' })

doc.moveDown(1)

// Separator
doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#eeeeee').stroke()

// Education
function sectionTitle(title) {
  doc.moveDown(0.6)
  doc.font('Helvetica-Bold').fontSize(12).fillColor('black').text(title)
  doc.moveDown(0.3)
}

sectionTitle('Education')

data.education.forEach((ed) => {
  doc.font('Helvetica-Bold').fontSize(10).text(`${ed.institution} — ${ed.degree}`, { continued: false })
  doc.font('Helvetica').fontSize(9).fillColor('gray').text(ed.period)
  doc.moveDown(0.4)
})

// Experience
sectionTitle('Experience')

data.experience.forEach((ex) => {
  doc.font('Helvetica-Bold').fontSize(10).text(`${ex.title}, ${ex.company}`)
  doc.font('Helvetica').fontSize(9).fillColor('gray').text(ex.period)
  doc.moveDown(0.2)
  ex.bullets.forEach((b) => {
    doc.font('Helvetica').fontSize(9).fillColor('black').list([b])
  })
  doc.moveDown(0.4)
})

// Projects
sectionTitle('Projects')

data.projects.forEach((p) => {
  doc.font('Helvetica-Bold').fontSize(10).text(p.name)
  doc.font('Helvetica').fontSize(9).fillColor('gray').text(p.description)
  doc.moveDown(0.4)
})

// Skills
sectionTitle('Skills')

const skillsLine = data.skills.join(' • ')
doc.font('Helvetica').fontSize(9).fillColor('black').text(skillsLine, { lineGap: 2 })

// Footer note
doc.moveDown(1)
doc.fontSize(8).fillColor('gray').text('Generated: Arjun Gupta · Portfolio', { align: 'left' })

// Finalize
doc.end()

stream.on('finish', () => {
  console.log(`Resume created at ${outPath}`)
})
