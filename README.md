# Traxión ChurnGuard

**Demo en vivo:** [https://hackaton-tau-eight.vercel.app](https://hackaton-tau-eight.vercel.app)

Aplicación web ejecutiva para el área de **Customer Success y Operaciones de Traxión** (Eje 2: *Clientes en Riesgo*), diseñada para identificar señales tempranas de abandono (*churn*) en cuentas industriales, evaluar su nivel de riesgo y generar planes de acción preventivos que faciliten la retención de clientes.

---

## 1. Problema que Resuelve

En operaciones logísticas y de transporte, la pérdida de un cliente no necesariamente ocurre de manera repentina. Antes de una cancelación contractual pueden presentarse señales de deterioro, como:

- Disminución en los niveles de puntualidad y cumplimiento del servicio (SLA).
- Caídas en los indicadores de satisfacción del cliente (NPS).
- Acumulación de quejas operativas sin resolver.
- Cercanía de la fecha de vencimiento del contrato.

**Traxión ChurnGuard** centraliza estas señales para facilitar la identificación de clientes en riesgo y ayudar a los equipos de Customer Success y Operaciones a tomar medidas preventivas antes de una posible cancelación.

### ¿Para quién está diseñado?

- **Customer Success / Key Account Managers (KAMs):** seguimiento de cuentas, detección de señales de insatisfacción y coordinación de estrategias de retención.
- **Gerentes de Operaciones:** identificación de problemas operativos que puedan comprometer la continuidad del servicio y la relación comercial.

---

## 2. Arquitectura y Stack Tecnológico

La solución integra una interfaz web ejecutiva con un flujo de automatización e inteligencia artificial, además de un mecanismo de respaldo local para mantener la disponibilidad durante las demostraciones.

| Componente | Tecnología |
|---|---|
| Frontend | React 19, Vite 6 |
| Estilos e interfaz | Tailwind CSS v4, Lucide React |
| Orquestación e IA | n8n AI Engine, Groq LLM |
| Infraestructura | AWS EC2 |
| Respaldo local | JavaScript (`calculateLocalFallback`) |
| Despliegue frontend | Vercel |

### ¿Cómo funciona?

1. **Captura de información:** el usuario ingresa los indicadores operativos y de satisfacción del cliente mediante un formulario.
2. **Procesamiento y análisis:** el frontend envía los datos al flujo de n8n alojado en AWS EC2 mediante el endpoint `POST /webhook/evaluar-cliente`.
3. **Evaluación del riesgo:** el flujo analiza las señales de negocio, considera factores como vencimiento contractual, variaciones de puntualidad, NPS y quejas abiertas, y utiliza un modelo de lenguaje para generar un diagnóstico estructurado en JSON.
4. **Generación de acciones:** los resultados se presentan en un panel ejecutivo con el nivel de riesgo y un plan de acción preventivo.
5. **Respaldo automático:** si el webhook falla o supera un tiempo de espera de 12 segundos, se activa el motor heurístico local `calculateLocalFallback`, permitiendo completar la evaluación sin depender de la disponibilidad del servicio externo.

---

## 3. Funcionalidades Principales

### Panel ejecutivo
- Indicador del estado de conexión con `AWS EC2 + n8n AI Engine`.
- Interfaz en modo oscuro orientada a entornos corporativos.
- Visualización centralizada de los resultados de cada evaluación.

### Formulario de evaluación industrial

Captura los siguientes indicadores:

- Nombre del cliente.
- Días restantes para el vencimiento del contrato.
- Puntualidad anterior y actual (%).
- NPS anterior y actual (escala de 0 a 10).
- Número de quejas abiertas.
- Descripción cualitativa de la situación del cliente.

### Escenarios de prueba precargados

La aplicación incluye tres escenarios que permiten demostrar su funcionamiento con diferentes condiciones operativas:

| Escenario | Cliente | Nivel esperado |
|---|---|---|
| 01. Caso Oficial | Cliente Industrial Bajío S.A. | Alto / Crítico |
| 02. Preventivo | Manufactura Norte S.A. | Medio |
| 03. Saludable | Automotriz Querétaro | Bajo |

### Panel de resultados

Después de cada evaluación, se presenta:

- **Nivel de riesgo:** Crítico, Alto, Medio o Bajo.
- **Score de riesgo:** indicador numérico de 0 a 100 (`score_riesgo`).
- **Señal principal:** factor de mayor relevancia identificado durante el análisis.
- **Validación del expediente:** identificación de información faltante.
- **Plan de acción preventivo:** tabla con acciones recomendadas, responsables y plazos en días.
- **Exportación rápida:** opción **Copiar resumen ejecutivo** para compartir los resultados.

---

## 4. Cómo Probarlo

### Demo en producción

1. Ingresa a [Traxión ChurnGuard](https://hackaton-tau-eight.vercel.app).
2. Verifica el indicador de conexión con `AWS EC2 + n8n AI Engine` en el encabezado.
3. Selecciona uno de los tres escenarios precargados:
   - **01. Crítico (80d):** Cliente Industrial Bajío S.A. — 80 días para el vencimiento, puntualidad de 96% a 91%, NPS de 8 a 6 y 3 quejas abiertas.
   - **02. Preventivo:** Manufactura Norte S.A. — deterioro moderado de los indicadores.
   - **03. Saludable:** Automotriz Querétaro — operación estable.
4. Haz clic en **Analizar Riesgo con IA**.
5. Revisa el diagnóstico, el score de riesgo y el plan de acción preventivo generado.

### Ejecución local

Clona el repositorio e instala las dependencias:

```bash
npm install
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Para generar el bundle de producción:

```bash
npm run build
```

---

## 5. Impacto Esperado

- **Detección temprana de clientes en riesgo:** identificación de señales de deterioro antes de las ventanas críticas de renovación contractual.
- **Retención preventiva:** generación de acciones concretas para atender problemas operativos y de satisfacción antes de que escalen.
- **Coordinación entre equipos:** asignación de responsables y plazos que faciliten la colaboración entre Customer Success y Operaciones.
- **Visibilidad ejecutiva:** transformación de indicadores dispersos en un score de riesgo y un diagnóstico fácil de interpretar.
- **Estandarización de decisiones:** un enfoque estructurado para evaluar cuentas y priorizar esfuerzos de retención.

---

## 6. Limitaciones y Consideraciones

Esta versión corresponde a un prototipo funcional desarrollado para fines de demostración en el hackatón.

- **Captura de información:** los indicadores se ingresan manualmente o mediante escenarios precargados. Una implementación productiva podría conectarse mediante API o procesos ETL a los sistemas ERP, CRM y plataformas de monitoreo GPS/TMS de Traxión.
- **Infraestructura de demostración:** el flujo de n8n se ejecuta en una instancia AWS EC2 y se expone mediante un túnel de Cloudflare para facilitar la comunicación con el frontend.
- **Calibración del modelo:** el sistema combina reglas heurísticas y análisis mediante un modelo de lenguaje. Para convertirlo en una herramienta predictiva de producción sería necesario calibrar y validar sus criterios con el historial real de renovaciones, cancelaciones e incidencias de Traxión.
- **Alcance de los resultados:** el score representa una evaluación de riesgo basada en los indicadores proporcionados; no constituye una probabilidad estadística de abandono validada con datos históricos.

---

## 7. Flujo de n8n

El flujo de automatización exportado se encuentra disponible en el repositorio:

[`Flujo de n8n.json`](./Flujo%20de%20n8n.json)

Permite consultar la estructura del proceso de evaluación y la integración del motor de inteligencia artificial.
