import { useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCopy,
  Check,
  ShieldAlert,
  Activity,
  Cpu,
  ListChecks,
  FileCheck2,
} from 'lucide-react'

function getRiskTheme(nivel = '') {
  const normalized = nivel.toLowerCase()
  if (normalized.includes('crític') || normalized.includes('critic') || normalized.includes('alto')) {
    return {
      badge: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
      bar: 'from-rose-500 to-red-400',
      text: 'text-rose-400',
      glow: 'shadow-rose-950/40',
    }
  }
  if (normalized.includes('medio')) {
    return {
      badge: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
      bar: 'from-amber-500 to-yellow-400',
      text: 'text-amber-400',
      glow: 'shadow-amber-950/40',
    }
  }
  return {
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    bar: 'from-emerald-500 to-cyan-400',
    text: 'text-emerald-400',
    glow: 'shadow-emerald-950/40',
  }
}

export default function ResultsPanel({ result, isLoading, isFallback, clientName }) {
  const [copied, setCopied] = useState(false)

  if (isLoading) {
    return (
      <section className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/30 flex flex-col items-center justify-center min-h-[420px] gap-4">
        <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center animate-pulse">
          <Activity className="h-6 w-6 text-emerald-400 animate-spin" />
        </div>
        <div className="text-center">
          <h3 className="text-base font-semibold text-white">
            Procesando análisis en n8n AI Engine...
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Evaluando puntualidad, tendencia de NPS, quejas y ventana contractual.
          </p>
        </div>
      </section>
    )
  }

  if (!result) {
    return (
      <section className="bg-slate-900/50 border border-dashed border-slate-800 rounded-2xl p-8 sm:p-10 flex flex-col items-center justify-center min-h-[420px] text-center">
        <div className="h-14 w-14 rounded-2xl bg-slate-800/70 border border-slate-700/80 flex items-center justify-center mb-4">
          <ShieldAlert className="h-7 w-7 text-slate-400" />
        </div>
        <h3 className="text-base font-semibold text-slate-200">
          Listo para evaluar riesgo de abandono
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 max-w-md mt-1.5">
          Selecciona un escenario de prueba o captura los indicadores del cliente y haz clic en{' '}
          <span className="text-emerald-400 font-medium">Analizar Riesgo con IA</span>.
        </p>
      </section>
    )
  }

  const theme = getRiskTheme(result.nivel_riesgo)
  const score = Math.max(0, Math.min(100, Number(result.score_riesgo) || 0))
  const missingData = result.datos_faltantes || []
  const actionPlan = result.plan_accion || []

  const handleCopySummary = async () => {
    const lines = [
      `TRAXIÓN CHURNGUARD - RESUMEN EJECUTIVO`,
      `Cliente: ${clientName || 'No especificado'}`,
      `Nivel de Riesgo: ${result.nivel_riesgo} (Score: ${score}/100)`,
      `Señal Principal: ${result.senal_principal}`,
      `Validación de Expediente: ${
        missingData.length === 0
          ? 'Expediente operativo completo'
          : `Datos faltantes: ${missingData.join(', ')}`
      }`,
      ``,
      `Plan de Acción Preventivo:`,
      ...actionPlan.map((item, idx) => {
        const accion = item.accion || item.accion_preventiva || 'Acción preventiva'
        const resp = item.responsable || 'Por asignar'
        const plazo = item.plazo_dias ?? item.plazo ?? '-'
        return `${idx + 1}. ${accion} | Resp: ${resp} | Plazo: ${plazo} días`
      }),
    ]

    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard fallback silently ignored
    }
  }

  return (
    <section className="space-y-5">
      {/* Tarjeta principal de Riesgo y Score */}
      <div
        className={`bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl ${theme.glow}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Diagnóstico de Retención
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-white mt-0.5">
              {clientName || 'Cliente Evaluado'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {isFallback && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                <Cpu className="h-3 w-3 text-cyan-400" />
                Modo Respaldo Local
              </span>
            )}
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copiado
                </>
              ) : (
                <>
                  <ClipboardCopy className="h-3.5 w-3.5 text-slate-400" />
                  Copiar resumen ejecutivo
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          <div className="sm:col-span-5 flex flex-col items-start">
            <span className="text-xs text-slate-400 mb-1.5">Nivel de Riesgo</span>
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-lg sm:text-xl font-bold tracking-tight ${theme.badge}`}
            >
              <ShieldAlert className="h-5 w-5" />
              {result.nivel_riesgo}
            </div>
          </div>

          <div className="sm:col-span-7">
            <div className="flex items-end justify-between mb-2">
              <span className="text-xs text-slate-400">Score de Riesgo (0 - 100)</span>
              <span className={`text-2xl font-bold tabular-nums ${theme.text}`}>
                {score}
                <span className="text-xs font-normal text-slate-500 ml-0.5">/100</span>
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${theme.bar} transition-all duration-500`}
                style={{ width: `${score}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Señal principal detectada */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg shadow-black/20">
        <div className="flex items-start gap-3">
          <div className="h-9 w-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0 mt-0.5">
            <Activity className="h-4 w-4 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Señal principal detectada
            </h3>
            <p className="text-sm sm:text-base text-slate-100 mt-1 leading-relaxed">
              {result.senal_principal}
            </p>
          </div>
        </div>
      </div>

      {/* Validación de datos faltantes */}
      {missingData.length === 0 ? (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Validación de datos faltantes
            </h4>
            <p className="text-sm text-emerald-100 mt-0.5">
              Expediente operativo completo
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Validación de datos faltantes
            </h4>
            <ul className="mt-1.5 space-y-1 text-sm text-amber-100 list-disc list-inside">
              {missingData.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Tabla de Plan de Acción */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl overflow-hidden shadow-lg shadow-black/20">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center gap-2">
          <ListChecks className="h-4 w-4 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white">Plan de Acción Preventivo</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800/80 bg-slate-950/60 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-3 px-5">Acción Preventiva</th>
                <th className="py-3 px-4">Responsable</th>
                <th className="py-3 px-5 text-right">Plazo (en días)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-sm">
              {actionPlan.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-6 px-5 text-center text-slate-500">
                    <FileCheck2 className="h-5 w-5 mx-auto mb-1.5 opacity-60" />
                    Sin acciones registradas.
                  </td>
                </tr>
              ) : (
                actionPlan.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-3.5 px-5 text-slate-200">
                      {item.accion || item.accion_preventiva || 'Acción preventiva'}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-800 text-slate-200 border border-slate-700">
                        {item.responsable || 'Por asignar'}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right font-semibold tabular-nums text-emerald-400 whitespace-nowrap">
                      {item.plazo_dias ?? item.plazo ?? '-'} días
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
