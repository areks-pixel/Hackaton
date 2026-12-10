const WEBHOOK_URL =
  'https://nvidia-dating-ruling-pmid.trycloudflare.com/webhook/evaluar-cliente'
const TIMEOUT_MS = 12000

/**
 * Motor heurístico de respaldo local equivalente al flujo de n8n.
 * Garantiza que la demo nunca falle si el túnel o el servidor no responden.
 */
export function calculateLocalFallback(payload) {
  const dias = Number(payload.dias_vencimiento) || 0
  const puntAnt = Number(payload.puntualidad_anterior) || 0
  const puntAct = Number(payload.puntualidad_actual) || 0
  const npsAnt = Number(payload.nps_anterior) || 0
  const npsAct = Number(payload.nps_actual) || 0
  const quejas = Number(payload.quejas_abiertas) || 0
  const detalle = (payload.detalle_quejas || '').trim()

  const caidaPuntualidad = Math.max(0, puntAnt - puntAct)
  const caidaNps = Math.max(0, npsAnt - npsAct)

  let score = 10
  if (dias <= 90) score += 28
  else if (dias <= 180) score += 14

  score += Math.min(25, caidaPuntualidad * 4.5)
  if (puntAct < 93) score += 10

  score += Math.min(20, caidaNps * 8)
  if (npsAct <= 6) score += 8

  score += Math.min(22, quejas * 7)

  score = Math.max(5, Math.min(98, Math.round(score)))

  let nivel_riesgo = 'Bajo'
  if (score >= 75) nivel_riesgo = 'Crítico'
  else if (score >= 60) nivel_riesgo = 'Alto'
  else if (score >= 35) nivel_riesgo = 'Medio'

  let senal_principal = 'Operación estable dentro de los parámetros SLA acordados.'
  if (caidaPuntualidad >= 4 && quejas >= 2) {
    senal_principal = `Deterioro operativo crítico: caída de ${caidaPuntualidad.toFixed(1)}% en puntualidad con ${quejas} quejas abiertas y renovación en ${dias} días.`
  } else if (caidaNps >= 2) {
    senal_principal = `Erosión acelerada de satisfacción (NPS cayó ${caidaNps} puntos) previa al vencimiento contractual.`
  } else if (quejas > 0) {
    senal_principal = `Incidencia activa (${quejas} queja${quejas > 1 ? 's' : ''}) con impacto moderado en la percepción del servicio.`
  } else if (dias <= 90) {
    senal_principal = `Ventana crítica de renovación contractual (${dias} días restantes).`
  }

  const datos_faltantes = []
  if (!payload.cliente?.trim()) datos_faltantes.push('Nombre del cliente')
  if (quejas > 0 && !detalle) {
    datos_faltantes.push('Detalle descriptivo de las quejas abiertas')
  }

  const plan_accion = []
  if (nivel_riesgo === 'Crítico' || nivel_riesgo === 'Alto') {
    plan_accion.push(
      {
        accion: 'Auditoría inmediata de turnos críticos (6:00 am) y asignación de supervisor dedicado',
        responsable: 'Gerente de Operaciones',
        plazo_dias: 3,
      },
      {
        accion: 'Sesión ejecutiva de contención y plan de remediación de SLA con el cliente',
        responsable: 'Customer Success Lead',
        plazo_dias: 5,
      },
      {
        accion: 'Propuesta de renovación anticipada con garantías de puntualidad y bonificación por SLA',
        responsable: 'Director Comercial',
        plazo_dias: 15,
      }
    )
  } else if (nivel_riesgo === 'Medio') {
    plan_accion.push(
      {
        accion: 'Revisión y conciliación de incidencias administrativas o de facturación abiertas',
        responsable: 'Customer Success Manager',
        plazo_dias: 5,
      },
      {
        accion: 'Seguimiento quincenal de indicadores de puntualidad y cierre de brechas',
        responsable: 'Coordinador de Operaciones',
        plazo_dias: 14,
      }
    )
  } else {
    plan_accion.push(
      {
        accion: 'Mantener monitoreo mensual de SLA y programar QBR de reconocimiento de valor',
        responsable: 'Customer Success Manager',
        plazo_dias: 30,
      },
      {
        accion: 'Explorar oportunidades de expansión de flota o rutas adicionales',
        responsable: 'Account Executive',
        plazo_dias: 45,
      }
    )
  }

  return {
    nivel_riesgo,
    score_riesgo: score,
    senal_principal,
    datos_faltantes,
    plan_accion,
  }
}

function normalizeResponse(raw) {
  const data = Array.isArray(raw) ? raw[0] : raw
  if (!data || typeof data !== 'object') {
    throw new Error('Respuesta inválida del motor de IA')
  }

  return {
    nivel_riesgo: data.nivel_riesgo || 'Medio',
    score_riesgo: Number(data.score_riesgo ?? 50),
    senal_principal: data.senal_principal || 'Sin señal principal reportada.',
    datos_faltantes: Array.isArray(data.datos_faltantes) ? data.datos_faltantes : [],
    plan_accion: Array.isArray(data.plan_accion) ? data.plan_accion : [],
  }
}

export async function evaluateClientRisk(form) {
  const payload = {
    cliente: String(form.cliente || '').trim(),
    dias_vencimiento: Number(form.dias_vencimiento),
    puntualidad_anterior: Number(form.puntualidad_anterior),
    puntualidad_actual: Number(form.puntualidad_actual),
    nps_anterior: Number(form.nps_anterior),
    nps_actual: Number(form.nps_actual),
    quejas_abiertas: Number(form.quejas_abiertas),
    detalle_quejas: String(form.detalle_quejas || '').trim(),
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const json = await response.json()
    return {
      data: normalizeResponse(json),
      isFallback: false,
      payload,
    }
  } catch {
    return {
      data: calculateLocalFallback(payload),
      isFallback: true,
      payload,
    }
  } finally {
    clearTimeout(timeoutId)
  }
}
