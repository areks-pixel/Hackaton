# Bitácora de IA — Traxión ChurnGuard

## Objetivo del Proyecto
Construir una solución para el **Eje 2: Clientes en Riesgo** que detecte señales tempranas de fuga en clientes industriales de Traxión y genere planes de acción preventivos, integrando un frontend en React con un motor de automatización e IA en **AWS EC2 + n8n + Groq** y respaldo heurístico local.

---

## Registro de Iteraciones (Prompts, Respuestas y Correcciones)

### Iteración 1: Arquitectura del Dashboard y Escenarios de Prueba (Frontend)
* **Prompt utilizado:**
  > *"Crea una aplicación web en modo oscuro para Customer Success de Traxión llamada 'Traxión ChurnGuard' (Eje: Clientes en Riesgo). Incluye un formulario con días a vencimiento de contrato, puntualidad anterior/actual, NPS anterior/actual, quejas abiertas y detalle en texto. Agrega 3 botones con casos de prueba precargados (Caso Oficial en riesgo crítico a 80 días, Caso Preventivo y Caso Saludable) y un panel para mostrar nivel de riesgo, señal principal, datos faltantes y tabla de plan de acción."*
* **Qué devolvió la IA:**
  * Generó una interfaz funcional en React con el formulario completo, los tres botones de casos precargados y el panel de resultados renderizando datos simulados estáticamente dentro del mismo componente.
* **Qué se corrigió o rechazó:**
  * **Rechazado:** Se descartó el uso de datos estáticos acoplados al componente visual y la ausencia de validación cuando un ejecutivo deja campos vacíos (como historial de puntualidad o días de contrato).
  * **Corregido:** Se extrajo la lógica de datos a un servicio dedicado (`churnApi.js`), se agregó validación explícita de campos faltantes en el expediente y se incorporó un botón para copiar el resumen ejecutivo al portapapeles.

---

### Iteración 2: Integración con Webhook en AWS EC2 + n8n y Respaldo Local
* **Prompt utilizado:**
  > *"Conecta el botón 'Analizar Riesgo con IA' mediante fetch POST a mi webhook de n8n desplegado en AWS EC2 (`https://nvidia-dating-ruling-pmid.trycloudflare.com/webhook/evaluar-cliente`). Envía el JSON con las métricas del formulario, muestra un indicador de carga y agrega un timeout de 12 segundos con un motor de cálculo heurístico local automático por si el servidor no responde."*
* **Qué devolvió la IA:**
  * Implementó la petición `fetch` asíncrona hacia el endpoint y un bloque `try/catch` básico, apuntando inicialmente a la IP pública HTTP de EC2 sin manejo de cancelación por tiempo de espera.
* **Qué se corrigió o rechazó:**
  * **Rechazado:** Las peticiones directas por HTTP eran bloqueadas por el navegador (*Mixed Content* al desplegar el frontend en HTTPS en Vercel) y la interfaz quedaba bloqueada si el modelo tardaba en responder.
  * **Corregido:** Se expuso el puerto `5678` de n8n mediante un túnel cifrado HTTPS (`cloudflared`), se configuraron cabeceras CORS en el nodo *Respond to Webhook* y se implementó un `AbortController` de 12 segundos que activa `calculateLocalFallback` automáticamente.

---

### Iteración 3: Refinamiento del System Prompt en n8n para Salida JSON Estricta (Backend IA)
* **Prompt utilizado (System Message en nodo LLM de n8n):**
  > *"Eres un especialista senior en retención B2B para Traxión. Evalúa el riesgo de fuga combinando métricas operativas (variación de puntualidad, delta de NPS, días a vencimiento) y el texto de las quejas. Devuelve ÚNICAMENTE un objeto JSON válido (sin bloques markdown ```json ni texto adicional) con las claves exactas: nivel_riesgo, score_riesgo, senal_principal, datos_faltantes y plan_accion (accion, responsable, plazo_dias)."*
* **Qué devolvió la IA:**
  * El modelo (`openai/gpt-oss-120b` en Groq) generó el análisis de riesgo y el plan preventivo, pero envolvió la salida en bloques Markdown (` ```json ... ``` `) con texto conversacional extra y subestimó la severidad cuando el NPS era de 6 pero el contrato vencía en 80 días.
* **Qué se corrigió o rechazó:**
  * **Rechazado:** Se descartó delegar el cálculo matemático de riesgo únicamente al LLM y aceptar respuestas con formato Markdown que rompían `JSON.parse()` en el frontend.
  * **Corregido:** Se antepuso un nodo **Code** en n8n que calcula las variaciones (`delta_puntualidad`, `delta_nps`) y pondera la ventana crítica de renovación (≤ 90 días), restringiendo la salida del modelo a JSON puro.

---

### Iteración 4 (Extra): Rediseño Corporativo con Identidad Grupo Traxión
* **Prompt utilizado:**
  > *"Aplica la identidad visual oficial de Grupo Traxión usando el skill `frontend-design` sobre base oscura carbón (`#0C0C0E`), acento Naranja Traxión (`#F5821F`) y Cian logístico (`#38BDF8`), con tipografía tabular (`JetBrains Mono`) y deltas calculados en vivo."*
* **Qué devolvió la IA:**
  * Generó dos propuestas: primero una versión genérica en tonos azul marino/menta, luego una versión en modo claro que perdía contraste ejecutivo y finalmente la interfaz oscura de telemetría con barras segmentadas y deltas en tiempo real.
* **Qué se corrigió o rechazó:**
  * **Rechazado:** Se revirtieron mediante Git tanto el diseño genérico inicial como el modo claro por no reflejar la estética de centro de comando operativo de Traxión.
  * **Corregido:** Se consolidó la interfaz de telemetría oscura con logotipo geométrico corporativo, indicadores de variación en vivo (`-5.0%`, `-2 pts`) y barra segmentada de riesgo.
