import { createWriteStream, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import PDFDocument from 'pdfkit'

const here = dirname(fileURLToPath(import.meta.url))
const outPath = resolve(here, '..', 'public', 'resume.pdf')
mkdirSync(dirname(outPath), { recursive: true })

const PAGE_W = 595.28
const PAGE_H = 841.89
const MARGIN = 46
const CONTENT_W = PAGE_W - MARGIN * 2

const ink = '#12161f'
const body = '#2c3444'
const soft = '#5b6577'
const accent = '#1f5fd0'
const rule = '#d8dee9'

const doc = new PDFDocument({
  size: 'A4',
  margin: MARGIN,
  info: {
    Title: 'DERANGULA VISHNUVARDHAN — Resume',
    Author: 'DERANGULA VISHNUVARDHAN',
    Subject: 'AI & Machine Learning Engineering Student | Software Developer',
    Keywords: 'AI, Machine Learning, Software Engineering, Python, FastAPI, RAG, LLM',
  },
})

doc.pipe(createWriteStream(outPath))

/* ---------------- helpers ---------------- */

const left = MARGIN
const bottomLimit = PAGE_H - MARGIN - 18

function ensure(space) {
  if (doc.y + space > bottomLimit) doc.addPage()
}

function section(title) {
  ensure(46)
  doc.moveDown(0.55)
  doc
    .font('Helvetica-Bold')
    .fontSize(9.2)
    .fillColor(accent)
    .text(title.toUpperCase(), left, doc.y, { characterSpacing: 1.1, width: CONTENT_W })
  const y = doc.y + 3
  doc
    .moveTo(left, y)
    .lineTo(left + CONTENT_W, y)
    .lineWidth(0.8)
    .strokeColor(rule)
    .stroke()
  doc.y = y + 7
}

function entryHead(title, meta) {
  ensure(34)
  const startY = doc.y
  doc
    .font('Helvetica-Bold')
    .fontSize(10)
    .fillColor(ink)
    .text(title, left, startY, { width: CONTENT_W - 120, lineGap: 1 })
  const afterTitle = doc.y
  doc
    .font('Helvetica')
    .fontSize(8.6)
    .fillColor(soft)
    .text(meta, left + CONTENT_W - 118, startY + 1, { width: 118, align: 'right' })
  doc.y = Math.max(afterTitle, startY + 13)
}

function subLine(text) {
  doc.font('Helvetica-Oblique').fontSize(8.8).fillColor(soft).text(text, left, doc.y, {
    width: CONTENT_W,
  })
}

function bullet(text) {
  ensure(16)
  const y = doc.y
  doc
    .font('Helvetica')
    .fontSize(8.9)
    .fillColor(body)
    .text('•', left + 1, y, { width: 10 })
  doc.text(text, left + 13, y, { width: CONTENT_W - 13, lineGap: 1.2 })
  doc.y += 2.2
}

function paragraph(text) {
  doc.font('Helvetica').fontSize(9.1).fillColor(body).text(text, left, doc.y, {
    width: CONTENT_W,
    lineGap: 1.6,
    align: 'justify',
  })
}

/* ---------------- header ---------------- */

doc
  .font('Helvetica-Bold')
  .fontSize(21)
  .fillColor(ink)
  .text('DERANGULA VISHNUVARDHAN', left, MARGIN, {
    width: CONTENT_W,
    characterSpacing: 0.4,
  })

doc
  .font('Helvetica')
  .fontSize(9.8)
  .fillColor(accent)
  .text('AI & Machine Learning Engineering Student  |  Software Developer', {
    width: CONTENT_W,
  })

doc.moveDown(0.45)

doc
  .font('Helvetica')
  .fontSize(8.6)
  .fillColor(soft)
  .text(
    [
      'Guntur, Andhra Pradesh, India',
      'eaglekpbh2323@gmail.com',
      '+91 9618698941',
    ].join('   ·   '),
    { width: CONTENT_W, lineGap: 1.4 },
  )

const headerRuleY = doc.y + 6
doc
  .moveTo(left, headerRuleY)
  .lineTo(left + CONTENT_W, headerRuleY)
  .lineWidth(1.1)
  .strokeColor(accent)
  .stroke()
doc.y = headerRuleY + 2

/* ---------------- summary ---------------- */

section('Summary')
paragraph(
  'Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning with hands-on experience building AI-powered applications, machine learning projects and full-stack systems. Proficient in Python, FastAPI, SQL, LLM integration, Retrieval-Augmented Generation (RAG), embeddings, semantic search and REST API development. Experienced with database integration, predictive modeling and cloud deployment.',
)

/* ---------------- skills ---------------- */

section('Technical Skills')
const skills = [
  ['Programming', 'Python, SQL, Java, JavaScript'],
  ['AI & LLMs', 'LLMs, Prompt Engineering, RAG, Embeddings, Semantic Search, AI Application Development'],
  ['Backend & APIs', 'FastAPI, REST APIs, API Integration, SQLAlchemy'],
  ['Databases & Search', 'PostgreSQL, Database Design, FAISS, Vector Search'],
  ['Machine Learning', 'Scikit-learn, Pandas, NumPy, Predictive Modeling, Data Preprocessing'],
  ['Frontend', 'React, TypeScript, Vite, HTML, CSS'],
  ['Tools & Deployment', 'Git, GitHub, Linux, AWS, Vercel, Render, Neon PostgreSQL'],
]

for (const [label, value] of skills) {
  ensure(16)
  const y = doc.y
  doc.font('Helvetica-Bold').fontSize(8.8).fillColor(ink).text(`${label}:`, left, y, { width: 108 })
  doc
    .font('Helvetica')
    .fontSize(8.8)
    .fillColor(body)
    .text(value, left + 112, y, { width: CONTENT_W - 112, lineGap: 1.1 })
  doc.y += 1.6
}

/* ---------------- projects ---------------- */

section('Projects')

entryHead('RecallAI — AI-Powered Document Intelligence Platform', 'Python · FastAPI · React')
bullet(
  'Built a full-stack AI-powered document intelligence application integrating conversational AI and knowledge retrieval.',
)
bullet(
  'Implemented Retrieval-Augmented Generation with embeddings, semantic search and a FAISS similarity index for grounded answers over uploaded documents.',
)
bullet(
  'Developed backend REST APIs with FastAPI, SQLAlchemy and PostgreSQL, managing schema changes with Alembic migrations.',
)
bullet('Built the frontend in React and TypeScript and deployed the application to the cloud.')

entryHead('Stock Price Prediction System', 'Scikit-learn · Pandas · NumPy')
bullet(
  'Built a machine learning pipeline for stock price prediction using historical financial data, preprocessing and feature preparation.',
)
bullet(
  'Trained and compared Ridge Regression, Random Forest and XGBoost models to evaluate predictive performance across algorithms.',
)

entryHead('Space Invaders — Interactive Arcade Game', 'Python · Pygame · OOP')
bullet(
  'Developed a complete arcade game with player controls, enemy formation movement, shooting mechanics, collision detection and scoring.',
)
bullet('Implemented game-state management and object-oriented game entities in Python with Pygame.')

/* ---------------- experience ---------------- */

section('Experience')
entryHead(
  'AWS Cloud Computing & DevOps Internship — APSSDC',
  'Summer 2026',
)
subLine('Andhra Pradesh State Skill Development Corporation · Andhra Pradesh, India')
doc.moveDown(0.25)
bullet(
  'Gained practical exposure to cloud infrastructure, Linux environments and DevOps workflows.',
)
bullet('Worked with infrastructure provisioning, deployment processes and cloud architecture fundamentals.')

/* ---------------- education ---------------- */

section('Education')
entryHead(
  'Vasireddy Venkatadri Institute of Technology (VVIT)',
  '2023 – 2027',
)
subLine('B.Tech Computer Science and Engineering — Artificial Intelligence & Machine Learning')
doc.moveDown(0.2)
doc
  .font('Helvetica')
  .fontSize(8.8)
  .fillColor(body)
  .text('CGPA: 8.4 / 10   ·   Guntur, Andhra Pradesh', left, doc.y, { width: CONTENT_W })

/* ---------------- certifications ---------------- */

section('Certifications')
for (const cert of [
  ['Introduction to Large Language Models', 'NPTEL'],
  ['Machine Learning using Python Programming', 'NPTEL'],
  ['Deep Learning Fundamentals', 'WorldQuant University'],
  ['The Complete Python Developer', 'Udemy'],
]) {
  ensure(15)
  const y = doc.y
  doc.font('Helvetica').fontSize(8.9).fillColor(body).text(cert[0], left, y, { width: CONTENT_W - 150 })
  doc
    .font('Helvetica')
    .fontSize(8.6)
    .fillColor(soft)
    .text(cert[1], left + CONTENT_W - 150, y, { width: 150, align: 'right' })
  doc.y = Math.max(doc.y, y + 12)
}

/* ---------------- footer ---------------- */

const footY = PAGE_H - MARGIN + 8
doc
  .font('Helvetica')
  .fontSize(7.4)
  .fillColor(soft)
  .text('DERANGULA VISHNUVARDHAN  ·  eaglekpbh2323@gmail.com  ·  github.com/Vishnuvardhan4238', left, footY, {
    width: CONTENT_W,
    align: 'center',
  })

doc.end()

console.log(`Resume written to ${outPath}`)
