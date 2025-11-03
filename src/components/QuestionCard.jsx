// src/components/QuestionCard.jsx
export default function QuestionCard({ q, index, onAnswer, selectedIndex, locked }) {
  return (
    <div className="card space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm uppercase tracking-wide text-slate-500">Question {index + 1}</div>
        {q.difficulty && (
          <span className="text-xs rounded-full px-2 py-1 bg-slate-100 text-slate-600">
            {q.difficulty.toUpperCase()}
          </span>
        )}
      </div>

      <div className="text-lg font-medium text-slate-800">{q.text}</div>

      {q.imageUrl && (
        <div className="rounded-xl overflow-hidden ring-1 ring-slate-200">
          <img src={q.imageUrl} alt="question visual" className="w-full h-auto block" loading="lazy" />
        </div>
      )}

      <div className="grid gap-2">
        {q.options.map((opt, i) => {
          const isSelected = selectedIndex === i
          return (
            <button
              key={i}
              disabled={locked}
              onClick={() => onAnswer(i)}
              className={`btn btn-ghost text-left justify-start ${isSelected ? 'ring-2 ring-indigo-500' : ''}`}
            >
              <span className="mr-2 font-semibold">{String.fromCharCode(65 + i)}.</span> {opt}
            </button>
          )
        })}
      </div>
    </div>
  )
}
