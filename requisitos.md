## 💻 Qué debes hacer

### Cuenta y configuración
- [x] Crea una cuenta gratuita en https://console.groq.com/
- [x] Genera una API Key y guárdala en un archivo `.env` (por ejemplo, `NEXT_PUBLIC_GROQ_API_KEY`)
- [x] ~~Confirma que la clave funciona haciendo una llamada `fetch` de prueba a `https://api.groq.com/openai/v1/chat/completions` con el Bearer token en la cabecera `Authorization`~~ *(lo dejamos como está)*

### Interfaz de chat
- [ ] Genera el layout inicial de la interfaz con v0.dev y expórtalo a tu proyecto Next.js
- [x] Construye un campo de texto y un botón de envío que disparen la llamada a la API
- [x] Muestra el historial completo de la conversación — mensajes del usuario y respuestas de la IA visualmente diferenciados
- [x] Usa `useState` para gestionar la lista de mensajes y el valor del campo de texto
- [x] Cada vez que el usuario envíe un mensaje, agrégalo al estado y envía el **historial completo de la conversación** (todos los turnos anteriores) a la API de Groq

> ⚠️ **IMPORTANTE:** La API debe llamarse usando `fetch` — sin SDK de terceros ni librerías de envoltorio. Debes configurar manualmente las cabeceras `Authorization: Bearer <tu_clave>` y `Content-Type: application/json` en cada petición.

### Promesas y flujo asíncrono
- [x] Gestiona la llamada `fetch` usando `async/await`
- [x] Mientras la API procesa la petición, muestra un indicador de carga o un estado "pensando..." en la interfaz — usa `useState` para controlarlo
- [x] Si la API devuelve un error (código de estado no 2xx), captúralo y muestra al usuario un mensaje claro y legible en lugar de dejar que la aplicación falle

### Panel de uso de tokens y métricas
- [x] Tras cada respuesta, lee el objeto `usage` de la respuesta de la API de Groq
- [x] Acumula y muestra el total acumulado de **tokens de prompt enviados** durante toda la sesión
- [x] Acumula y muestra el total acumulado de **tokens de completado recibidos** durante toda la sesión
- [x] Muestra el **total combinado de tokens** consumidos hasta el momento en la sesión
- [x] Muestra al menos una métrica adicional de la respuesta de Groq: nombre del modelo, tiempo de respuesta o tokens por segundo

### Persistencia de sesión
- [x] Usa `useEffect` para cargar el historial de la conversación desde `localStorage` cuando el componente se monte
- [x] Guarda el historial de la conversación en `localStorage` después de cada nuevo mensaje para que la sesión sobreviva una recarga de página
- [x] Incluye un botón "Borrar conversación" que reinicie el estado de mensajes y limpie el `localStorage`

## Brief del lead
> Tu tech lead ha compartido el siguiente brief:
>
> **Lo que necesitamos**
> * Una interfaz de chat donde el usuario pueda escribir mensajes y recibir respuestas de la IA
> * Una cuenta en [Groq](https://groq.com/) con una API Key almacenada como variable de entorno
> * Usar el **qwen/qwen3.8-27b** disponible en el plan gratuito de Groq
> * Cada respuesta de Groq incluye un objeto `usage` — registra y muestra el consumo de tokens (tokens de prompt, tokens de completado y totales acumulados) para toda la sesión
> * Al menos una métrica adicional de la respuesta debe aparecer en la interfaz: nombre del modelo, tiempo de respuesta o tokens por segundo son opciones válidas
> * El historial de la conversación debe sobrevivir una recarga de página — el usuario no debería perder su sesión por haber cerrado accidentalmente la pestaña
El tech lead también mencionó que esto es un prototipo, así que la interfaz no tiene que ser perfecta visualmente — pero los datos deben ser precisos y siempre actualizados.