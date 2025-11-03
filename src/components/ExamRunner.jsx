// src/components/ExamRunner.jsx
import { useEffect, useState } from 'react'
import { loadQuestionsCSV } from '../utils/csv.js'
import QuestionCard from './QuestionCard.jsx'
import Summary from './Summary.jsx'

// Limit (optional). Set to null to use ALL questions from the CSV.
const QUESTIONS_LIMIT = null

export default function ExamRunner({ examKey, onExit }) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [results, setResults] = useState([])
  const [selectedIndex, setSelectedIndex] = useState(null)

  const totalToAsk = QUESTIONS_LIMIT ? Math.min(QUESTIONS_LIMIT, questions.length) : questions.length
  const finished = results.length >= totalToAsk

  useEffect(() => {
    (async () => {
      try {
        setLoading(true)
        setError(null)
        const all = await loadQuestionsCSV(examKey)
        if (!all.length) throw new Error('No questions found in CSV.')
        setQuestions(all)          // <- order as in CSV
        setCurrentIndex(0)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    })()
  }, [examKey])

  function handleAnswer(i) {
    setSelectedIndex(i)
  }

  function next() {
    if (selectedIndex === null) return
    const q = questions[currentIndex]
    const correct = selectedIndex === q.answerIndex

    setResults(prev => [...prev, { q, correct, chosen: selectedIndex }])
    setSelectedIndex(null)

    if (results.length + 1 >= totalToAsk) return // will show Summary
    setCurrentIndex(idx => idx + 1)
  }

  function retake() {
    // restart from the first question in the same order
    setResults([])
    setSelectedIndex(null)
    setCurrentIndex(0)
  }

  if (loading) return <div className="card">Loading questions…</div>
  if (error) return <div className="card text-red-600">Error: {error}</div>

  if (finished) {
    return (
      <div className="space-y-4">
        <Summary results={results} onRetake={retake} onExit={onExit} />
      </div>
    )
  }

  const current = questions[currentIndex]
  if (!current) {
    return (
      <div className="card">
        <div className="text-slate-700">No questions available.</div>
        <button className="btn btn-primary mt-4" onClick={onExit}>Back</button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-slate-600">
          Exam: <span className="font-medium">{examKey.toUpperCase()}</span> •&nbsp;
          Question {currentIndex + 1} of {totalToAsk}
        </div>
        
      </div>

      <QuestionCard
        q={current}
        index={currentIndex}
        onAnswer={handleAnswer}
        selectedIndex={selectedIndex}
        locked={false}
      />

      <div className="flex items-center justify-between">
        <div className="text-sm text-slate-500">
          Selected: {selectedIndex === null ? '—' : String.fromCharCode(65 + selectedIndex)}
        </div>
        <button
          onClick={next}
          className={`btn btn-primary ${selectedIndex === null ? 'opacity-50 pointer-events-none' : ''}`}
        >
          {currentIndex + 1 >= totalToAsk ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  )
}
