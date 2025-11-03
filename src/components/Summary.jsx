export default function Summary({ results, onRetake, onExit }) {
  const total = results.length
  const correct = results.filter(r => r.correct).length

  // 1) Section-wise aggregation
  const bySection = results.reduce((acc, r) => {
    const sec = (r.q.section || "Misc").toUpperCase()
    if (!acc[sec]) acc[sec] = { correct: 0, total: 0 }
    acc[sec].total += 1
    if (r.correct) acc[sec].correct += 1
    return acc
  }, {})

  // Build sortable stats with accuracy %
  const sectionStats = Object.entries(bySection).map(([sec, s]) => {
    const acc = s.total ? Math.round((s.correct / s.total) * 100) : 0
    return { section: sec, correct: s.correct, total: s.total, acc }
  }).sort((a, b) => a.acc - b.acc) // weakest first

  // 2) Heuristic tips per section name
  function tipForSection(sec) {
    const s = sec.toUpperCase()
    if (/(VARC|VERBAL|RC|ENGLISH)/.test(s))
      return "Strengthen reading comprehension; drill vocab & inference questions."
    if (/(DILR|LRDI|LOGIC|REASONING)/.test(s))
      return "Practice sets with tables/graphs; focus on puzzles & constraint tracking."
    if (/(QA|QUANT|MATH|QUANTITATIVE)/.test(s))
      return "Revise arithmetic/algebra basics; time yourself on mixed problem sets."
    if (/(AWA|IR|ANALYSIS|WRITING)/.test(s))
      return "Structure responses; use templates, evidence, and clear comparisons."
    if (/(GEOMETRY)/.test(s))
      return "Review theorems & diagrams; solve formula-based practice quickly."
    if (/(NUMBER|ALGEBRA)/.test(s))
      return "Revise identities, divisibility, and equation manipulation drills."
    return "Review fundamentals and attempt targeted practice from recent mistakes."
  }

  // 3) Build exactly 3 focus lines (or fewer if <3 sections answered)
  const focusLines = sectionStats.slice(0, 3).map(s =>
    `• ${s.section}: ${s.acc}% accuracy — ${tipForSection(s.section)}`
  )

  return (
    <div className="card space-y-4">
      <h2 className="text-xl font-semibold text-slate-800">Summary</h2>

      <div className="text-slate-700">
        Overall: <span className="font-semibold">{correct}</span> / {total}
      </div>

      {/* Section-wise table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
          <thead className="bg-slate-50">
            <tr>
              <th className="text-left px-3 py-2 border-b">Section</th>
              <th className="text-right px-3 py-2 border-b">Correct</th>
              <th className="text-right px-3 py-2 border-b">Total</th>
              <th className="text-right px-3 py-2 border-b">Accuracy</th>
            </tr>
          </thead>
          <tbody>
            {sectionStats.map(s => (
              <tr key={s.section} className="odd:bg-white even:bg-slate-50">
                <td className="px-3 py-2">{s.section}</td>
                <td className="px-3 py-2 text-right">{s.correct}</td>
                <td className="px-3 py-2 text-right">{s.total}</td>
                <td className="px-3 py-2 text-right">{s.acc}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 3-line Focus Areas */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
        <div className="text-sm font-semibold text-amber-900 mb-1">Focus Areas</div>
        {focusLines.length ? (
          <ul className="list-disc pl-5 text-sm text-amber-900 space-y-1">
            {focusLines.map((line, i) => <li key={i}>{line}</li>)}
          </ul>
        ) : (
          <div className="text-sm text-amber-900">Not enough data to suggest focus areas.</div>
        )}
      </div>

      <div className="flex gap-2">
        <button className="btn btn-primary" onClick={onRetake}>Retake</button>
        <button className="btn" onClick={onExit}>Choose another exam</button>
      </div>

     
    </div>
  )
}
