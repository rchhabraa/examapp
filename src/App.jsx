import { useState } from 'react'
import ExamSelector from './components/ExamSelector.jsx'
import ExamRunner from './components/ExamRunner.jsx'

export default function App() {
  const [examKey, setExamKey] = useState(null)
  const [restartToken, setRestartToken] = useState(0)

  const handleExit = () => {
    setExamKey(null)
    setRestartToken(t => t + 1) // force fresh state on next run
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b bg-white/70 backdrop-blur">
        <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-semibold text-slate-800">
           Unithink Assessments 
          </h1>
          {/*<a
            className="text-sm text-indigo-700 hover:text-indigo-900"
            href=""
            onClick={(e) => { e.preventDefault(); window.location.reload() }}
          >
            Reload
          </a>*/}
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        {!examKey ? (
          <div className="space-y-6">
            <p className="text-slate-600">
              Choose an exam to begin. 
            </p>
            <ExamSelector onSelect={setExamKey} />
          </div>
        ) : (
          <ExamRunner key={restartToken} examKey={examKey} onExit={handleExit} />
        )}
      </main>

      <footer className="mx-auto max-w-5xl px-4 py-10 text-center text-sm text-slate-500">
        Powered by Unithink Education International.
      </footer>
    </div>
  )
}
