const EXAMS = [
  { key: 'cat', name: 'CAT' },
  { key: 'gre', name: 'GRE' },
  { key: 'gmat', name: 'GMAT' },
]

export default function ExamSelector({ onSelect }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {EXAMS.map(exam => (
        <button
          key={exam.key}
          className="card hover:shadow-md hover:-translate-y-0.5 transition"
          onClick={() => onSelect(exam.key)}
        >
          <div className="flex items-center justify-center">
            <div>
              <div className="text-lg font-semibold text-slate-800">{exam.name}</div>
              
            </div>
            
          </div>
        </button>
      ))}
    </div>
  )
}
