import { useState } from 'react'
import { Loader2, RotateCcw, ArrowRight } from 'lucide-react'
import { TEST_SCENARIOS } from '../data/scenarios'

const SCENARIO_TABS = [
  { id: 'critico', shortLabel: '01. Crítico (80d)' },
  { id: 'medio', shortLabel: '02. Preventivo' },
  { id: 'bajo', shortLabel: '03. Saludable' },
]

function formatDelta(diff, unit, decimals = 0) {
  if (Number.isNaN(diff)) return null
  const sign = diff > 0 ? '+' : ''
  const formatted = decimals > 0 ? diff.toFixed(decimals) : Math.round(diff)
  return `${sign}${formatted}${unit}`
}

function getDeltaTone(diff) {
  if (diff < 0) return 'text-[#EF4444] bg-[#EF4444]/10 border-[#EF4444]/30'
  if (diff > 0) return 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30'
  return 'text-zinc-400 bg-zinc-800/60 border-zinc-700/60'
}

export default function EvaluationForm({
  form,
  onChange,
  onLoadScenario,
  onReset,
  onSubmit,
  isLoading,
}) {
  const [activeTab, setActiveTab] = useState('critico')

  const handleInput = (field) => (e) => {
    setActiveTab(null)
    onChange(field, e.target.value)
  }

  const handleSelectTab = (scenario) => {
    setActiveTab(scenario.id)
    onLoadScenario(scenario.data)
  }

  const handleResetClick = () => {
    setActiveTab(null)
    onReset()
  }

  const hasPunt =
    form.puntualidad_anterior !== '' && form.puntualidad_actual !== ''
  const puntDelta = hasPunt
    ? Number(form.puntualidad_actual) - Number(form.puntualidad_anterior)
    : NaN

  const hasNps = form.nps_anterior !== '' && form.nps_actual !== ''
  const npsDelta = hasNps
    ? Number(form.nps_actual) - Number(form.nps_anterior)
    : NaN

  return (
    <section className="bg-[#141417] border border-[#27272A] rounded-xl p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#9AD7E4]">
            TELEMETRÍA DE CUENTA
          </span>
          <h2 className="text-base font-semibold text-zinc-100 mt-0.5">
            Parámetros de Evaluación
          </h2>
        </div>
        <button
          type="button"
          onClick={handleResetClick}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-200 px-2.5 py-1.5 rounded-md border border-[#27272A] hover:border-[#3D3D3D] bg-[#1A1A1F] transition-colors cursor-pointer disabled:opacity-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Limpiar
        </button>
      </div>

      {/* Segmented Control de Escenarios */}
      <div className="mb-5">
        <div className="grid grid-cols-3 p-1 rounded-lg bg-[#0C0C0E] border border-[#27272A] gap-1">
          {SCENARIO_TABS.map((tab) => {
            const scenario = TEST_SCENARIOS.find((s) => s.id === tab.id)
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                disabled={isLoading}
                onClick={() => scenario && handleSelectTab(scenario)}
                className={`px-2 py-1.5 rounded-md font-mono text-[11px] font-medium transition-colors truncate cursor-pointer disabled:opacity-50 ${
                  isActive
                    ? 'bg-[#1A1A1F] text-zinc-100 border border-[#3D3D3D]'
                    : 'text-zinc-500 hover:text-zinc-300 border border-transparent'
                }`}
                title={scenario?.label}
              >
                {tab.shortLabel}
              </button>
            )
          })}
        </div>
      </div>

      {/* Formulario */}
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5">
            Nombre del cliente
          </label>
          <input
            type="text"
            required
            placeholder="Ej. Cliente Industrial Bajío S.A."
            value={form.cliente}
            onChange={handleInput('cliente')}
            className="w-full rounded-lg bg-[#18181B] border border-zinc-800/80 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#F97316] transition-colors"
          />
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              Vencimiento (días)
            </label>
            <input
              type="number"
              min="0"
              required
              placeholder="80"
              value={form.dias_vencimiento}
              onChange={handleInput('dias_vencimiento')}
              className="w-full rounded-lg bg-[#18181B] border border-zinc-800/80 px-3 py-2 font-mono tabular-nums text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#F97316] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              Quejas abiertas
            </label>
            <input
              type="number"
              min="0"
              required
              placeholder="3"
              value={form.quejas_abiertas}
              onChange={handleInput('quejas_abiertas')}
              className="w-full rounded-lg bg-[#18181B] border border-zinc-800/80 px-3 py-2 font-mono tabular-nums text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#F97316] transition-colors"
            />
          </div>
        </div>

        {/* Puntualidad con delta en vivo */}
        <div className="pt-1 border-t border-zinc-800/60">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-zinc-400">
              Puntualidad SLA (%)
            </span>
            {hasPunt && (
              <span
                className={`font-mono tabular-nums text-[11px] font-medium px-1.5 py-0.5 rounded border ${getDeltaTone(
                  puntDelta
                )}`}
              >
                {formatDelta(puntDelta, '%', 1)}
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                Anterior
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                required
                placeholder="96"
                value={form.puntualidad_anterior}
                onChange={handleInput('puntualidad_anterior')}
                className="w-full rounded-lg bg-[#18181B] border border-zinc-800/80 px-3 py-2 font-mono tabular-nums text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#F97316] transition-colors"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                Actual
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                required
                placeholder="91"
                value={form.puntualidad_actual}
                onChange={handleInput('puntualidad_actual')}
                className="w-full rounded-lg bg-[#18181B] border border-zinc-800/80 px-3 py-2 font-mono tabular-nums text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#F97316] transition-colors"
              />
            </div>
          </div>
        </div>

        {/* NPS con delta en vivo */}
        <div className="pt-1 border-t border-zinc-800/60">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-zinc-400">
              NPS Ejecutivo (0-10)
            </span>
            {hasNps && (
              <span
                className={`font-mono tabular-nums text-[11px] font-medium px-1.5 py-0.5 rounded border ${getDeltaTone(
                  npsDelta
                )}`}
              >
                {formatDelta(npsDelta, ' pts', 0)}
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                Anterior
              </label>
              <input
                type="number"
                min="0"
                max="10"
                step="0.1"
                required
                placeholder="8"
                value={form.nps_anterior}
                onChange={handleInput('nps_anterior')}
                className="w-full rounded-lg bg-[#18181B] border border-zinc-800/80 px-3 py-2 font-mono tabular-nums text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#F97316] transition-colors"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                Actual
              </label>
              <input
                type="number"
                min="0"
                max="10"
                step="0.1"
                required
                placeholder="6"
                value={form.nps_actual}
                onChange={handleInput('nps_actual')}
                className="w-full rounded-lg bg-[#18181B] border border-zinc-800/80 px-3 py-2 font-mono tabular-nums text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#F97316] transition-colors"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5">
            Detalle de quejas abiertas
          </label>
          <textarea
            rows={3}
            placeholder="Describe incidencias operativas, retrasos, facturación o seguimiento..."
            value={form.detalle_quejas}
            onChange={handleInput('detalle_quejas')}
            className="w-full rounded-lg bg-[#18181B] border border-zinc-800/80 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#F97316] transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#F5821F] hover:bg-[#E06D0B] text-white font-semibold text-sm py-2.5 px-4 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Procesando telemetría...
            </>
          ) : (
            <>
              Analizar Riesgo con IA
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </section>
  )
}
