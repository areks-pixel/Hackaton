import { Sparkles, FlaskConical, Loader2, RotateCcw } from 'lucide-react'
import { TEST_SCENARIOS } from '../data/scenarios'

const TONE_CLASSES = {
  rose: 'border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-200',
  amber: 'border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200',
}

export default function EvaluationForm({
  form,
  onChange,
  onLoadScenario,
  onReset,
  onSubmit,
  isLoading,
}) {
  const handleInput = (field) => (e) => {
    onChange(field, e.target.value)
  }

  return (
    <section className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl shadow-black/30">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 pb-4 border-b border-slate-800/80">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Evaluación de Cliente Industrial
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Ingresa los indicadores operativos y de experiencia para calcular el riesgo de abandono.
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-200 px-2.5 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-950/60 transition-colors self-start sm:self-auto disabled:opacity-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Limpiar
        </button>
      </div>

      {/* Escenarios de prueba */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
          <FlaskConical className="h-3.5 w-3.5 text-cyan-400" />
          Cargar escenario de prueba
        </div>
        <div className="grid grid-cols-1 gap-2">
          {TEST_SCENARIOS.map((scenario) => (
            <button
              key={scenario.id}
              type="button"
              disabled={isLoading}
              onClick={() => onLoadScenario(scenario.data)}
              className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-all flex items-center justify-between gap-2 cursor-pointer disabled:opacity-50 ${TONE_CLASSES[scenario.tone]}`}
            >
              <span>{scenario.label}</span>
              <span className="text-[11px] opacity-80 shrink-0">Cargar →</span>
            </button>
          ))}
        </div>
      </div>

      {/* Formulario */}
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            Nombre del cliente
          </label>
          <input
            type="text"
            required
            placeholder="Ej. Cliente Industrial Bajío S.A."
            value={form.cliente}
            onChange={handleInput('cliente')}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/40"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Días para vencimiento de contrato
            </label>
            <input
              type="number"
              min="0"
              required
              placeholder="Ej. 80"
              value={form.dias_vencimiento}
              onChange={handleInput('dias_vencimiento')}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/40"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Número de quejas abiertas
            </label>
            <input
              type="number"
              min="0"
              required
              placeholder="Ej. 3"
              value={form.quejas_abiertas}
              onChange={handleInput('quejas_abiertas')}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/40"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Puntualidad anterior (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.1"
              required
              placeholder="0 - 100"
              value={form.puntualidad_anterior}
              onChange={handleInput('puntualidad_anterior')}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/40"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Puntualidad actual (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.1"
              required
              placeholder="0 - 100"
              value={form.puntualidad_actual}
              onChange={handleInput('puntualidad_actual')}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/40"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              NPS anterior (0-10)
            </label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              required
              placeholder="0 - 10"
              value={form.nps_anterior}
              onChange={handleInput('nps_anterior')}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/40"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              NPS actual (0-10)
            </label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              required
              placeholder="0 - 10"
              value={form.nps_actual}
              onChange={handleInput('nps_actual')}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/40"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            Detalle de quejas abiertas
          </label>
          <textarea
            rows={3}
            placeholder="Describe incidencias operativas, retrasos, facturación o seguimiento..."
            value={form.detalle_quejas}
            onChange={handleInput('detalle_quejas')}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/40 resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-semibold text-sm py-3 px-4 shadow-lg shadow-emerald-950/50 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Analizando con n8n AI Engine...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Analizar Riesgo con IA
            </>
          )}
        </button>
      </form>
    </section>
  )
}
