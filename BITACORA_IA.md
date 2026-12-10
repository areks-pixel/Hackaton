# Bitácora de IA — Traxión ChurnGuard

## Objetivo del Proyecto
Construir una solución para el **Eje 2: Clientes en Riesgo** que detecte señales tempranas de fuga en clientes industriales de Traxión y genere planes de acción preventivos, integrando un frontend en React con un motor de automatización e IA en **AWS EC2 + n8n + Groq** y respaldo heurístico local.

---

## Registro de Iteraciones (3 Prompts y Correcciones)

### Iteración 1: Arquitectura del Dashboard y Escenarios de Prueba (Frontend)
* **Prompt utilizado:**
  > *"Crea una aplicación web en modo oscuro para Customer Success de Traxión llamada 'Traxión ChurnGuard' (Eje: Clientes en Riesgo). Incluye un formulario con días a vencimiento de contrato, puntualidad anterior/actual, NPS anterior/actual, quejas abiertas y detalle en texto. Agrega 3 botones con casos de prueba precargados (Caso Oficial en riesgo crítico a 80 días, Caso Preventivo y Caso Saludable) y un panel para mostrar nivel de riesgo, señal principal, datos faltantes y tabla de plan de acción."*
* **Qué falló / qué se corrigió:**
  * **Problema detectado:** En la primera versión, el componente visualizaba los resultados únicamente con datos estáticos simulados en memoria y no contemplaba validación cuando el usuario dejaba campos vacíos (por ejemplo, si faltaba el historial de puntualidad o días de contrato).
  * **Corrección aplicada:** Se separó la lógica de datos en un servicio dedicado (`churnApi.js`), se agregó validación explícita de campos faltantes para alertar al ejecutivo antes de cerrar el diagnóstico y se incorporó un botón de copia ejecutiva para compartir el reporte.

---

### Iteración 2: Integración con Webhook en AWS EC2 + n8n y Respaldo Local
* **Prompt utilizado:**
  > *"Conecta el botón 'Analizar Riesgo con IA' mediante fetch POST a mi webhook de n8n desplegado en AWS EC2 (`https://nvidia-dating-ruling-pmid.trycloudflare.com/webhook/evaluar-cliente`). Envía el JSON con las métricas del formulario, muestra un indicador de carga y agrega un timeout de 12 segundos con un motor de cálculo heurístico local automático por si el servidor no responde."*
* **Qué falló / qué se corrigió:**
  * **Problema detectado:** Al conectar el frontend en HTTPS con el backend en EC2, las peticiones directas a la IP pública por HTTP eran bloqueadas por el navegador (*Mixed Content*) y la interfaz se quedaba esperando indefinidamente si había latencia en el modelo.
  * **Corrección aplicada:** Se expuso el puerto `5678` de n8n mediante un túnel cifrado HTTPS (`cloudflared`), se habilitaron cabeceras CORS (`Access-Control-Allow-Origin: *`) en el nodo *Respond to Webhook* y se implementó un `AbortController` de 12 segundos que activa `calculateLocalFallback` sin interrumpir la experiencia de usuario.

---

### Iteración 3: Refinamiento del System Prompt en n8n para Salida JSON Estricta (Backend IA)
* **Prompt utilizado (System Message en nodo LLM de n8n):**
  > *"Eres un especialista senior en retención B2B para Traxión. Evalúa el riesgo de fuga combinando métricas operativas (variación de puntualidad, delta de NPS, días a vencimiento) y el texto de las quejas. Devuelve ÚNICAMENTE un objeto JSON válido (sin bloques markdown ```json ni texto adicional) con las claves exactas: nivel_riesgo, score_riesgo, senal_principal, datos_faltantes y plan_accion (accion, responsable, plazo_dias)."*
* **Qué falló / qué se corrigió:**
  * **Problema detectado:** Inicialmente, el modelo (`openai/gpt-oss-120b` en Groq) envolvía la respuesta entre etiquetas ` ```json ... ``` ` y agregaba texto introductorio, lo que provocaba errores de parseo (`JSON.parse`) en el frontend, además de subestimar el riesgo cuando el NPS aún era aceptable (6) pero el contrato vencía en menos de 90 días.
  * **Corrección aplicada:** Se antepuso un nodo **Code** en n8n que calcula previamente las variaciones (`delta_puntualidad`, `delta_nps`) y un `score_heuristico` ponderando la cercanía del vencimiento (≤ 90 días), y se restringió el *System Prompt* para devolver JSON puro sin formato Markdown, logrando respuestas limpias y consistentes.