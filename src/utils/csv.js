// src/utils/csv.js
import Papa from 'papaparse'

export async function loadQuestionsCSV(examKey) {
  const url = `/questions/${examKey}.csv`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Failed to load CSV: ${url}`)
  const csvText = await res.text()

  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: true,
      dynamicTyping: false,
      skipEmptyLines: true,
      complete: (results) => {
        const rows = results.data
        // IMPORTANT: we map in the SAME order as in the CSV (no sort)
        const questions = rows.map((row, idx) => normalizeRow(row, idx)).filter(Boolean)
        resolve(questions)
      },
      error: reject,
    })
  })
}

function normalizeRow(row, idx) {
  // Expected headers: id,exam,section,question,option_a,option_b,option_c,option_d,correct,[difficulty?],[image_url?]
  const text = (row.question || '').trim()
  const options = [
    row.option_a?.trim(),
    row.option_b?.trim(),
    row.option_c?.trim(),
    row.option_d?.trim(),
  ].filter(v => typeof v === 'string' && v.length)

  const correctRaw = (row.correct || '').trim().toUpperCase()
  const validLetters = ['A', 'B', 'C', 'D']
  const answerIndex = validLetters.indexOf(correctRaw)

  if (!text || options.length < 2 || answerIndex === -1) return null

  const difficulty = (row.difficulty || '').trim().toLowerCase() || null
  const imageUrl = (row.image_url || '').trim() || null

  return {
    id: row.id || String(idx + 1),
    exam: (row.exam || '').toUpperCase(),
    section: row.section || '',
    text,
    options,
    answerIndex,
    answerLetter: validLetters[answerIndex],
    difficulty,   // can be null — we’ll hide the badge in UI
    imageUrl,     // optional (works with your earlier image support)
  }
}
