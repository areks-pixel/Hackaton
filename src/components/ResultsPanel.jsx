import { useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCopy,
  Check,
  Activity,
  Cpu,
  Terminal,
  Monitor,
  Shield,
  Server,
  ArrowRight,
} from 'lucide-react'

function getRiskTheme(nivel = '') {
  const normalized = nivel.toLowerCase()
  if (
    normalized.includes('crític') ||
    normalized.includes('critic') ||
    normalized.includes('alto')
  ) {
    return {
      badge: 'bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/30',
      blockActive: 'bg-[#EF4444]',
      text: 'text-[#EF4444]',
      dot: 'bg-[#EF4444]',
    }
  }
  if (normalized.includes('medio')) {
    return {
      badge: 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/30',
      blockActive: 'bg-[#F59E0B]',
      text: 'text-[#F59E0B]',
      dot: 'bg-[#F59E0B]',
    }
  }
  return {
    badge: 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/30',
    blockActive: 'bg-[#10B981]',
    text: 'text-[#10B981]',
    dot: 'bg-[#10B981]',
  }
}

export default function ResultsPanel({
  result,
  isLoading,
  isFallback,
  clientName,
}) {
  const [copied, setCopied] = useState(false)

  if (isLoading) {
    return (
      <section className="bg-[#141417] border border-[#27272A] rounded-xl p-8 flex flex-col items-center justify-center min-h-[460px] gap-3">
        <div className="h-10 w-10 rounded-lg bg-[#1A1A1F] border border-[#27272A] flex items-center justify-center">
          <Activity className="h-5 w-5 text-[#F5821F] animate-pulse" />
        </div>
        <div className="text-center">
          <h3 className="text-sm font-semibold text-zinc-100">
            Evaluando telemetría en n8n AI Engine...
          </h3>
          <p className="font-mono text-xs text-zinc-500 mt-1">
            Calculando SLA, delta NPS y ventana contractual
          </p>
        </div>
      </section>
    )
  }

  if (!result) {
    const pipelineSteps = [
      { icon: Monitor, label: 'Frontend React', sub: 'Telemetría B2B' },
      { icon: Shield, label: 'Cloudflare HTTPS', sub: 'Túnel Seguro' },
      { icon: Server, label: 'AWS EC2 n8n', sub: 'Orquestador' },
      { icon: Cpu, label: 'Groq LLM', sub: 'Motor de Riesgo' },
    ]

    return (
      <section className="bg-[#141417] border border-[#27272A] rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center min-h-[460px] text-center">
        <div className="h-11 w-11 rounded-lg bg-[#1A1A1F] border border-[#27272A] flex items-center justify-center mb-3.5">
          <Terminal className="h-5 w-5 text-[#9AD7E4]" />
        </div>
        <h3 className="text-sm font-semibold text-zinc-200">
          Esperando parámetros de evaluación
        </h3>
        <p className="text-xs text-zinc-500 max-w-sm mt-1.5 leading-relaxed">
          Selecciona un escenario en la barra superior o captura los indicadores
          operativos y presiona{' '}
          <span className="text-[#F5821F] font-medium">Analizar Riesgo con IA</span>.
        </p>

        {/* Vista previa sutil de arquitectura en tiempo real */}
        <div className="w-full max-w-xl mt-8 pt-6 border-t border-[#27272A]">
          <span className="block font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-3.5">
            ARQUITECTURA DE TELEMETRÍA EN TIEMPO REAL
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {pipelineSteps.map((step, idx) => {
              const Icon = step.icon
              return (
                <div key={step.label} className="flex items-center gap-2">
                  <div className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-[#0C0C0E] border border-[#27272A] hover:border-[#3D3D3D] transition-colors text-left">
                    <Icon className="h-3.5 w-3.5 text-[#9AD7E4] shrink-0" />
                    <div>
                      <div className="font-mono text-[10px] font-semibold text-zinc-200 leading-none">
                        {step.label}
                      </div>
                      <div className="font-mono text-[9px] text-zinc-500 mt-0.5 leading-none">
                        {step.sub}
                      </div>
                    </div>
                  </div>
                  {idx < pipelineSteps.length - 1 && (
                    <ArrowRight className="h-3 w-3 text-zinc-600 shrink-0 hidden sm:block" />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    )
  }

  const theme = getRiskTheme(result.nivel_riesgo)
  const score = Math.max(0, Math.min(100, Number(result.score_riesgo) || 0))
  const filledBlocks = Math.round(score / 10)
  const missingData = result.datos_faltantes || []
  const actionPlan = result.plan_accion || []

  const handleCopySummary = async () => {
    const lines = [
      `TRAXIÓN CHURNGUARD - REPORTE EJECUTIVO`,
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
        const accion =
          item.accion || item.accion_preventiva || 'Acción preventiva'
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
    <section className="space-y-4">
      {/* Reporte Principal: Nivel de Riesgo + Score 10 bloques */}
      <div className="bg-[#141417] border border-[#27272A] rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#27272A]">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#9AD7E4]">
              DIAGNÓSTICO DE RETENCIÓN
            </span>
            <h2 className="text-lg font-bold text-zinc-100 mt-0.5">
              {clientName || 'Cliente Evaluado'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {isFallback && (
              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md font-mono text-[11px] bg-[#18181B] text-zinc-400 border border-zinc-800">
                <Cpu className="h-3 w-3 text-zinc-400" />
                Modo Respaldo Local
              </span>
            )}
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-[#18181B] hover:bg-zinc-800 text-zinc-200 border border-zinc-800 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#10B981]" />
                  Copiado
                </>
              ) : (
                <>
                  <ClipboardCopy className="h-3.5 w-3.5 text-zinc-400" />
                  Copiar resumen ejecutivo
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 pt-5 items-center">
          <div className="sm:col-span-5">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-2">
              Nivel de Riesgo
            </span>
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border text-base font-bold tracking-tight ${theme.badge}`}
            >
              <span className={`h-2 w-2 rounded-full ${theme.dot}`} />
              {result.nivel_riesgo}
            </div>
          </div>

          <div className="sm:col-span-7">
            <div className="flex items-baseline justify-between mb-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Score de Riesgo
              </span>
              <span
                className={`font-mono tabular-nums text-xl font-bold ${theme.text}`}
              >
                {score}
                <span className="text-xs font-normal text-zinc-500">/100</span>
              </span>
            </div>

            {/* Barra segmentada de precisión (10 bloques) */}
            <div
              className="grid grid-cols-10 gap-1.5"
              role="progressbar"
              aria-valuenow={score}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-2.5 rounded-xs transition-colors ${
                    i < filledBlocks
                      ? theme.blockActive
                      : 'bg-[#18181B] border border-zinc-800/80'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Señal principal detectada */}
      <div className="bg-[#141417] border border-[#27272A] rounded-xl p-5">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#9AD7E4]">
          SEÑAL PRINCIPAL DETECTADA
        </span>
        <p className="text-sm text-zinc-200 mt-1.5 leading-relaxed">
          {result.senal_principal}
        </p>
      </div>

      {/* Validación de datos faltantes */}
      {missingData.length === 0 ? (
        <div className="bg-[#111113] border border-[#10B981]/30 rounded-xl px-4 py-3 flex items-center gap-3">
          <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0" />
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#10B981] font-semibold">
              Validación:
            </span>
            <span className="text-xs text-zinc-300">
              Expediente operativo completo
            </span>
          </div>
        </div>
      ) : (
        <div className="bg-[#111113] border border-[#F59E0B]/30 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="h-4 w-4 text-[#F59E0B] shrink-0 mt-0.5" />
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B] font-semibold">
              Validación de datos faltantes
            </span>
            <ul className="mt-1 space-y-1 text-xs text-zinc-300 list-disc list-inside">
              {missingData.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Plan de Acción Preventivo */}
      <div className="bg-[#141417] border border-[#27272A] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#27272A] flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#9AD7E4] font-semibold">
            Plan de Acción Preventivo
          </span>
          <span className="font-mono tabular-nums text-[11px] text-zinc-500">
            {actionPlan.length} {actionPlan.length === 1 ? 'acción' : 'acciones'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800/80 bg-[#09090B]/60 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 px-5 font-medium">Acción Preventiva</th>
                <th className="py-2.5 px-4 font-medium">Responsable</th>
                <th className="py-2.5 px-5 font-medium text-right">Plazo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-sm">
              {actionPlan.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="py-6 px-5 text-center text-xs text-zinc-500"
                  >
                    Sin acciones registradas.
                  </td>
                </tr>
              ) : (
                actionPlan.map((item, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-[#18181B]/60 transition-colors"
                  >
                    <td className="py-3.5 px-5 text-xs sm:text-sm text-zinc-200 leading-snug">
                      {item.accion ||
                        item.accion_preventiva ||
                        'Acción preventiva'}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#18181B] border border-zinc-800 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                        {item.responsable || 'Por asignar'}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono tabular-nums text-xs font-semibold text-zinc-200 whitespace-nowrap">
                      {item.plazo_dias ?? item.plazo ?? '-'}d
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
