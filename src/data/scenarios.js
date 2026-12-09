export const TEST_SCENARIOS = [
  {
    id: 'critico',
    label: 'Caso Oficial (Riesgo Alto/Crítico)',
    badge: 'Alto / Crítico',
    tone: 'rose',
    data: {
      cliente: 'Cliente Industrial Bajío S.A.',
      dias_vencimiento: 80,
      puntualidad_anterior: 96,
      puntualidad_actual: 91,
      nps_anterior: 8,
      nps_actual: 6,
      quejas_abiertas: 3,
      detalle_quejas:
        'Retrasos recurrentes en turnos de entrada de 6:00 am y falta de seguimiento de supervisor',
    },
  },
  {
    id: 'medio',
    label: 'Caso Preventivo (Riesgo Medio)',
    badge: 'Preventivo',
    tone: 'amber',
    data: {
      cliente: 'Manufactura Norte S.A.',
      dias_vencimiento: 165,
      puntualidad_anterior: 98,
      puntualidad_actual: 95,
      nps_anterior: 9,
      nps_actual: 8,
      quejas_abiertas: 1,
      detalle_quejas: 'Diferencia menor en desglose de facturación mensual',
    },
  },
  {
    id: 'bajo',
    label: 'Caso Saludable (Riesgo Bajo)',
    badge: 'Saludable',
    tone: 'emerald',
    data: {
      cliente: 'Automotriz Querétaro',
      dias_vencimiento: 310,
      puntualidad_anterior: 99,
      puntualidad_actual: 99,
      nps_anterior: 9,
      nps_actual: 9,
      quejas_abiertas: 0,
      detalle_quejas: '',
    },
  },
]

export const EMPTY_FORM = {
  cliente: '',
  dias_vencimiento: '',
  puntualidad_anterior: '',
  puntualidad_actual: '',
  nps_anterior: '',
  nps_actual: '',
  quejas_abiertas: '',
  detalle_quejas: '',
}
