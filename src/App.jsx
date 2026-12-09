import { useState } from 'react'
import Header from './components/Header'
import EvaluationForm from './components/EvaluationForm'
import { EMPTY_FORM, TEST_SCENARIOS } from './data/scenarios'

export default function App() {
  const [form, setForm] = useState(TEST_SCENARIOS[0].data)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleLoadScenario = (scenarioData) => {
    setForm({ ...scenarioData })
  }

  const handleReset = () => {
    setForm({ ...EMPTY_FORM })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 600)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <EvaluationForm
              form={form}
              onChange={handleChange}
              onLoadScenario={handleLoadScenario}
              onReset={handleReset}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
          </div>
          <div className="lg:col-span-7">
            <div className="bg-slate-900/50 border border-dashed border-slate-800 rounded-2xl p-8 text-center text-slate-400 text-sm">
              Panel de resultados ejecutivos listo para conectar en el siguiente módulo.
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
