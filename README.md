# Traxión ChurnGuard

Aplicación web ejecutiva en modo oscuro para el área de **Customer Success y Operaciones de Traxión** (Eje: *Clientes en Riesgo*), diseñada para evaluar en tiempo real el riesgo de abandono (*churn*) de clientes industriales y generar planes de acción preventivos.

## Arquitectura y Stack Tecnológico

- **Frontend:** React 19 + Vite 6 + Tailwind CSS v4 + Lucide React.
- **Backend / Orquestación IA:** n8n AI Engine alojado en AWS EC2, expuesto mediante túnel seguro (`POST /webhook/evaluar-cliente`).
- **Resiliencia:** Motor heurístico de respaldo local en JavaScript (`calculateLocalFallback`) que se activa automáticamente si el webhook tarda más de 12 segundos o falla, garantizando continuidad operativa en demostraciones.

## Funcionalidades Principales

1. **Header Ejecutivo:** Muestra el estado de conexión con `AWS EC2 + n8n AI Engine`.
2. **Formulario de Evaluación Industrial:** Captura cliente, días para vencimiento, puntualidad anterior/actual (%), NPS anterior/actual (0-10), número de quejas abiertas y detalle cualitativo.
3. **Escenarios de Prueba Precargados:**
   - *Caso Oficial (Riesgo Alto/Crítico):* Cliente Industrial Bajío S.A.
   - *Caso Preventivo (Riesgo Medio):* Manufactura Norte S.A.
   - *Caso Saludable (Riesgo Bajo):* Automotriz Querétaro.
4. **Panel de Resultados Ejecutivos:**
   - Nivel de riesgo (`Crítico`, `Alto`, `Medio`, `Bajo`) y barra de `score_riesgo` (0-100).
   - Tarjeta de señal principal detectada.
   - Validación de datos faltantes en el expediente.
   - Tabla de plan de acción preventivo (Acción, Responsable y Plazo en días).
   - Exportación rápida al portapapeles con **Copiar resumen ejecutivo**.

## Ejecución Local

```bash
npm install
npm run dev
```

Para generar el bundle de producción:

```bash
npm run build
```

## Respaldo del Flujo n8n

El flujo exportado se encuentra en [`Flujo de n8n.json`](./Flujo%20de%20n8n.json).
