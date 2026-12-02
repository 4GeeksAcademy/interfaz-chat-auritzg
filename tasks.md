# ✅ Tasks — Chat Interface con Groq API

> **Proyecto:** Prototipo de interfaz de chat en React/Next.js que se comunica con la API de Groq, con métricas de tokens y persistencia de sesión.
>
> **Stack:** Next.js ^16.4.6 · React ^19.3.0 · TypeScript ^5 · Tailwind CSS ^4.3.3
>
> **Modelo:** `qwen/qwen3.8-27b` · **API Key:** `NEXT_PUBLIC_GROQ_API_KEY` en `.env`
>
> **Regla:** La carpeta `referencia/` es solo para consulta visual. No se copia código de ella. Está excluida del build (TypeScript y ESLint).

---

## 📋 Leyenda

- `⬜` = Pendiente
- `✅` = Completado

---

## 🏁 FASE 0 — Preparación del Entorno

> **Objetivo:** Aislar la carpeta `referencia/` para que no interfiera con el build y verificar que tenemos todo listo para empezar a codificar.

### Tarea 0.1 — Excluir `referencia/` de TypeScript

- [x] **Archivo:** `tsconfig.json`
- [x] **Qué hacer:** Añadir `"referencia"` al array `"exclude"`
- [x] **Antes:** `"exclude": ["node_modules"]`
- [x] **Después:** `"exclude": ["node_modules", "referencia"]`
- [x] **Por qué:** TypeScript no debe compilar los archivos de `referencia/` porque usan dependencias que no tenemos instaladas (shadcn/ui, base-ui/react, etc.)

### Tarea 0.2 — Excluir `referencia/` de ESLint

- [x] **Archivo:** `eslint.config.mjs`
- [x] **Qué hacer:** Añadir `"referencia/**"` al array de `globalIgnores()`
- [x] **Contexto:** El array actual es: `[".next/**", "out/**", "build/**", "next-env.d.ts"]`
- [x] **Resultado esperado:** ESLint ignorará toda la carpeta `referencia/`

### Tarea 0.3 — Verificar que la API Key existe

- [x] **Archivo:** `.env`
- [x] **Qué hacer:** Confirmar que el archivo `.env` existe y contiene la variable `NEXT_PUBLIC_GROQ_API_KEY=gsk_...`
- [x] **Nota:** El archivo está en `.gitignore`, no se sube a GitHub. Es seguro.

### ✅ Criterio de éxito de Fase 0

```
npm run dev    → Sin errores de compilación
npm run lint   → Sin errores de la carpeta referencia/
```

---

## 🏁 FASE 1 — Fundación: Tipos y Constantes

> **Objetivo:** Definir la base de datos del sistema que todos los componentes compartirán.
>
> **Contexto:** Tras la Fase 0, el proyecto está limpio y listo para recibir código nuevo. La carpeta `referencia/` está aislada. Ahora creamos la base sobre la que se construirán todos los componentes.

### Tarea 1.1 — Crear `components/chat/types.ts`

- [x] **Archivo a crear:** `components/chat/types.ts`
- [x] **Contenido a definir:**
  - [x] Tipo `ChatRole = 'user' | 'assistant'`
  - [x] Interfaz `ChatMessage { id: string; role: ChatRole; content: string }`
  - [x] Interfaz `SessionStats { promptTokens: number; completionTokens: number; totalTokens: number; responseTimeSeconds: number }`
  - [x] Constante `MODEL_NAME = 'qwen/qwen3.8-27b'`
  - [x] Constante `INITIAL_STATS: SessionStats` con todos los valores a 0
  - [x] Constante `GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'`
- [x] **Dependencias:** Ninguna
- [x] **Referencia (solo consulta):** `referencia/components/chat/types.ts`
- [x] **Diferencias clave con la referencia:**
  - Añadimos `totalTokens` a `SessionStats` (la referencia no lo tiene)
  - Usamos `MODEL_NAME = 'qwen/qwen3.8-27b'` (la referencia usa `qwen3.8-27b`)
  - No hardcodeamos la API Key (la referencia sí lo hace)

---

## 🏁 FASE 2 — Componentes Atómicos

> **Objetivo:** Construir cada pieza visual independiente. Estos componentes no dependen entre sí, así que pueden hacerse en cualquier orden.
>
> **Contexto:** Ya tenemos los tipos compartidos (`types.ts`). Ahora construimos las piezas visuales que formarán la interfaz. Cada una es un componente React independiente con su propia responsabilidad.

### Tarea 2.1 — Crear `message-bubble.tsx`

- [x] **Archivo a crear:** `components/chat/message-bubble.tsx`
- [x] **Dependencias:** `types.ts`
- [x] **Props:** `{ message: ChatMessage }`
- [x] **Marca como `'use client'`**
- [x] **Comportamiento esperado:**
  - [x] Si `message.role === 'user'`:
    - Alineación a la derecha (`items-end`)
    - Fondo azul (`bg-blue-600`), texto blanco (`text-white`)
    - Border radius: `rounded-2xl rounded-br-sm`
    - Sin label de modelo
  - [x] Si `message.role === 'assistant'`:
    - Alineación a la izquierda (`items-start`)
    - Fondo gris claro (`bg-gray-100`), texto oscuro
    - Border radius: `rounded-2xl rounded-bl-sm`
    - Label con `MODEL_NAME` arriba del mensaje en `font-mono text-[11px]`
  - [x] Ancho máximo: `max-w-[85%]` (en md: `max-w-[70%]`)
  - [x] Texto: `whitespace-pre-wrap break-words`
  - [x] Screen reader: `<span className="sr-only">You: </span>` o `Assistant: `
  - [x] IDs únicos con `crypto.randomUUID()`
- [x] **NO usar:** helpers `cn()`, librerías de iconos, componentes de shadcn

### Tarea 2.2 — Crear `thinking-indicator.tsx`

- [x] **Archivo a crear:** `components/chat/thinking-indicator.tsx`
- [x] **Dependencias:** `types.ts`
- [x] **Marca como `'use client'`**
- [x] **Comportamiento esperado:**
  - [x] `role="status" aria-live="polite"`
  - [x] Misma apariencia que una burbuja de assistant (mismo fondo, border-radius, label con `MODEL_NAME`)
  - [x] Texto: "Thinking"
  - [x] 3 dots animados con `animate-pulse`
  - [x] Escalonado de animación: dot1 (0ms), dot2 (200ms), dot3 (400ms) usando `style={{ animationDelay: '0ms' }}`
  - [x] No usar sintaxis `[animation-delay:...]` de shadcn

### Tarea 2.3 — Crear `error-banner.tsx`

- [x] **Archivo a crear:** `components/chat/error-banner.tsx`
- [x] **Dependencias:** Ninguna
- [x] **Marca como `'use client'`**
- [x] **Props:** `{ message: string; onDismiss: () => void }`
- [x] **Comportamiento esperado:**
  - [x] `role="alert"`
  - [x] Fondo: `bg-red-50/10` (rojo semitransparente)
  - [x] Borde: `border-red-500/40`
  - [x] Texto: `text-red-800`
  - [x] Icono: `⚠️` (unicode, sin librería de iconos)
  - [x] Botón dismiss: `✕` con `aria-label="Dismiss error"`
  - [x] Posición: debajo del header, con `mx-4 mt-3`
- [x] **NO usar:** `lucide-react`, helpers de clases

### Tarea 2.4 — Crear `chat-input.tsx`

- [x] **Archivo a crear:** `components/chat/chat-input.tsx`
- [x] **Dependencias:** Ninguna
- [x] **Marca como `'use client'`**
- [x] **Props:** `{ value: string; onChange: (v: string) => void; onSend: () => void; disabled: boolean }`
- [x] **Comportamiento esperado:**
  - [x] `<form>` con `onSubmit` que previene refresh (`event.preventDefault()`)
  - [x] Label `sr-only` con `htmlFor="chat-input"`
  - [x] Input `type="text"` con placeholder "Type your message..."
  - [x] Clases: `flex-1`, `rounded-full`, `focus-visible:ring-2`
  - [x] Botón "Send" `type="submit"`, deshabilitado si `value.trim().length === 0` o `disabled === true`
  - [x] Enter → `onKeyDown` → si `key === 'Enter'` → `onSend()`
  - [x] Protección contra IME composition asiático (`isComposing`, `keyCode === 229`)
- [x] **NO usar:** `Button` de shadcn, `SendHorizontal` de lucide-react

### Tarea 2.5 — Crear `stats-sidebar.tsx`

- [x] **Archivo a crear:** `components/chat/stats-sidebar.tsx`
- [x] **Dependencias:** `types.ts`
- [x] **Marca como `'use client'`**
- [x] **Props:** `{ stats: SessionStats; onReset: () => void }`
- [x] **Comportamiento esperado:**
  - [x] Sidebar: `md:w-[280px]`, borde izquierdo en desktop, borde superior en móvil
  - [x] Título: "Session statistics"
  - [x] Grid: `grid-cols-2` (móvil), `md:grid-cols-1` (desktop)
  - [x] **Card 1:** "Prompt tokens" → `stats.promptTokens.toLocaleString()`
  - [x] **Card 2:** "Completion tokens" → `stats.completionTokens.toLocaleString()`
  - [x] **Card 3:** "Total tokens" → `(stats.promptTokens + stats.completionTokens).toLocaleString()` — destacado (bold, text-lg)
  - [x] **Card 4:** "Response time" → `${stats.responseTimeSeconds.toFixed(2)}s`
  - [x] Cada card: `rounded-xl border p-4`
  - [x] Botón "Reset statistics" al final (`md:mt-auto`)
- [x] **NO usar:** `cn()` helper, `emphasized` con clases condicionales de shadcn

---

## 🏁 FASE 3 — Componente Compuesto: Lista de Mensajes

> **Objetivo:** Combinar los componentes atómicos de mensajes en una lista scrollable con auto-scroll.
>
> **Contexto:** Ya tenemos las burbujas (`message-bubble.tsx`) y el indicador de carga (`thinking-indicator.tsx`). Ahora los combinamos en una lista que gestiona el scroll y los estados vacío/carga.

### Tarea 3.1 — Crear `message-list.tsx`

- [x] **Archivo a crear:** `components/chat/message-list.tsx`
- [x] **Dependencias:** `message-bubble.tsx`, `thinking-indicator.tsx`, `types.ts`
- [x] **Marca como `'use client'`**
- [x] **Props:** `{ messages: ChatMessage[]; isLoading: boolean }`
- [x] **Comportamiento esperado:**
  - [x] Contenedor: `flex-1 overflow-y-auto`
  - [x] **Estado vacío** (`messages.length === 0 && !isLoading`):
    - Texto "Start a conversation"
    - Descripción: "Send a message to chat with the model. Token usage and response time will appear in the statistics panel."
  - [x] **Estado con mensajes:**
    - `<ol>` con `aria-label="Conversation"`
    - Cada mensaje: `<MessageBubble key={message.id} message={message} />`
  - [x] **Auto-scroll:**
    - `useRef<HTMLDivElement>(null)` como referencia al final
    - `useEffect` que dispara `bottomRef.current?.scrollIntoView({ behavior: 'smooth' })` cuando cambian `messages` o `isLoading`
  - [x] **Loading:** Si `isLoading === true`, añadir `<ThinkingIndicator />` al final
  - [x] `<div ref={bottomRef} />` al final del contenedor

---

## 🏁 FASE 4 — Orquestador Principal

> **Objetivo:** Construir el componente central que orquesta todos los demás: estados, fetch a la API, persistencia y manejo de errores.
>
> **Contexto:** Ya tenemos todos los componentes visuales (burbujas, input, sidebar, lista, indicadores). Ahora los ensamblamos en un componente que gestiona el estado de la aplicación, se comunica con la API de Groq, persiste en localStorage y maneja errores.

### Tarea 4.1 — Crear `chat-app.tsx` (Estructura y Estados)

- [x] **Archivo a crear:** `components/chat/chat-app.tsx`
- [x] **Dependencias:** TODOS los componentes anteriores + `types.ts`
- [x] **Marca como `'use client'`**
- [x] **Importar:**
  - [x] `useEffect`, `useState` desde `react`
  - [x] `ChatInput`, `ErrorBanner`, `MessageList`, `StatsSidebar`
  - [x] `ChatMessage`, `SessionStats`, `INITIAL_STATS`, `MODEL_NAME`, `GROQ_API_URL`
- [x] **Estados (useState):**
  - [x] `messages: ChatMessage[]` → inicial `[]`
  - [x] `input: string` → inicial `''`
  - [x] `isLoading: boolean` → inicial `false`
  - [x] `error: string | null` → inicial `null`
  - [x] `stats: SessionStats` → inicial `INITIAL_STATS`
- [x] **NOTA:** Esta tarea solo crea la estructura del componente con los estados. Las funcionalidades se añaden en las tareas siguientes.

### Tarea 4.2 — Implementar persistencia con localStorage

- [x] **Archivo:** `components/chat/chat-app.tsx` (sobre la estructura de 4.1)
- [x] **Añadir useEffect #1 — Cargar historial al montar:**
  - [x] `useEffect(() => { ... }, [])`
  - [x] Dentro: `localStorage.getItem('chat-messages')`
  - [x] Si existe: `JSON.parse(...)` → `setMessages(parsed)`
  - [x] Si no existe: no hacer nada
  - [x] Envolver en try/catch por si el JSON es inválido
- [x] **Añadir useEffect #2 — Guardar historial tras cada cambio:**
  - [x] `useEffect(() => { ... }, [messages])`
  - [x] Dentro: `localStorage.setItem('chat-messages', JSON.stringify(messages))`

### Tarea 4.3 — Implementar el envío de mensajes (handleSend)

- [x] **Archivo:** `components/chat/chat-app.tsx`
- [x] **Crear función `handleSend` como `async`:**
  - [x] **Paso 1 — Validación:** `const content = input.trim()` — si está vacío o `isLoading`, return
  - [x] **Paso 2 — Crear mensaje usuario:** `{ id: crypto.randomUUID(), role: 'user', content }`
  - [x] **Paso 3 — Actualizar estado:** `setMessages([...prev, userMessage])`, `setInput('')`, `setError(null)`, `setIsLoading(true)`
  - [x] **Paso 4 — Marcar tiempo:** `const startTime = Date.now()`
  - [x] **Paso 5 — Preparar fetch:**
    ```typescript
    const body = {
      messages: [...messages, userMessage].map(({ role, content }) => ({ role, content })),
      model: MODEL_NAME,
    }
    const headers = {
      'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GROQ_API_KEY}`,
      'Content-Type': 'application/json',
    }
    ```
  - [x] **Paso 6 — Ejecutar fetch:** `const response = await fetch(GROQ_API_URL, { method: 'POST', headers, body: JSON.stringify(body) })`

### Tarea 4.4 — Manejar la respuesta exitosa de la API

- [x] **Archivo:** `components/chat/chat-app.tsx` (continuación de handleSend)
- [x] **Si `response.ok`:**
  - [x] Parsear: `const data = await response.json()`
  - [x] Extraer contenido: `const assistantContent = data.choices[0].message.content`
  - [x] Extraer usage: `const usage = data.usage` (con valores `prompt_tokens`, `completion_tokens`, `total_tokens`)
  - [x] Calcular tiempo: `const responseTime = (Date.now() - startTime) / 1000`
  - [x] **Acumular stats:**
    ```typescript
    setStats(prev => ({
      promptTokens: prev.promptTokens + (usage?.prompt_tokens ?? 0),
      completionTokens: prev.completionTokens + (usage?.completion_tokens ?? 0),
      totalTokens: prev.totalTokens + (usage?.total_tokens ?? 0),
      responseTimeSeconds: responseTime,
    }))
    ```
  - [x] Crear mensaje assistant: `{ id: crypto.randomUUID(), role: 'assistant', content: assistantContent }`
  - [x] Añadir a messages: `setMessages(prev => [...prev, assistantMessage])`

### Tarea 4.5 — Manejar errores de la API

- [x] **Archivo:** `components/chat/chat-app.tsx`
- [x] **Si `!response.ok`:**
  - [x] Intentar parsear error: `const errorData = await response.json().catch(() => ({}))`
  - [x] **Mapear status a mensaje:**
    | Status | Mensaje |
    |---|---|
    | `401` | "Error de autenticación. Verifica que tu API Key de Groq sea correcta." |
    | `429` | "Demasiadas solicitudes. Espera un momento antes de enviar otro mensaje." |
    | `5xx` | "El servidor de Groq está teniendo problemas. Intenta de nuevo más tarde." |
    | Otro | `errorData.error?.message` o "Error desconocido al comunicarse con la API." |
  - [x] `setError(mensaje)`
- [x] **Capturar error de red:**
  - [x] Envolver todo el fetch en try/catch
  - [x] Si el error es de red: `setError("No se pudo conectar con la API. Verifica tu conexión a internet.")`
- [x] **Finalmente (siempre):** `setIsLoading(false)` en un bloque `finally`

### Tarea 4.6 — Implementar botones de control

- [x] **Archivo:** `components/chat/chat-app.tsx`
- [x] **Función `handleClearConversation`:**
  - [x] `setMessages([])`, `setError(null)`, `setStats(INITIAL_STATS)`
  - [x] `localStorage.removeItem('chat-messages')`
- [x] **Función `handleResetStats`:**
  - [x] `setStats(INITIAL_STATS)`

### Tarea 4.7 — Implementar el layout HTML completo

- [x] **Archivo:** `components/chat/chat-app.tsx` (template return)
- [x] **Estructura del layout en el return del componente:**
  ```
  div.h-dvh.flex.flex-col.md:flex-row
  ├── main.flex-1.flex-col
  │   ├── header.flex.items-center.justify-between
  │   │   ├── div (● Groq Chat + MODEL_NAME)
  │   │   └── button "Clear conversation"
  │   ├── (error && ErrorBanner)
  │   ├── MessageList(messages, isLoading)
  │   └── ChatInput(value, onChange, onSend, disabled=isLoading)
  └── StatsSidebar(stats, onReset=handleResetStats)
  ```
- [x] **Detalles del header:**
  - [x] Punto verde (`bg-emerald-500`, `rounded-full`, `size-2`)
  - [x] Título "Groq Chat"
  - [x] `MODEL_NAME` en `font-mono text-xs text-muted-foreground` (oculto en móvil)
  - [x] Botón "Clear conversation": deshabilitado si `messages.length === 0`
- [x] **Clases base del contenedor:**
  - [x] `bg-background text-foreground` para el fondo global

---

## 🏁 FASE 5 — Capa de Aplicación (App Router)

> **Objetivo:** Conectar nuestros componentes con Next.js, actualizar el layout global y los estilos.
>
> **Contexto:** El orquestador `ChatApp` ya está completo y funcional con todos sus componentes. Ahora lo conectamos con la página principal, actualizamos el layout y los estilos globales para que la aplicación tenga la paleta de colores correcta.

### Tarea 5.1 — Actualizar `app/globals.css`

- [x] **Archivo a modificar:** `app/globals.css`
- [x] **Estado actual:** CSS boilerplate de `create-next-app` con Geist fonts y dark mode básico
- [x] **Qué hacer:** Reescribir con la paleta de colores de nuestra interfaz
- [x] **Contenido nuevo:**
  ```css
  @import "tailwindcss";

  @theme inline {
    --color-background: oklch(1 0 0);
    --color-foreground: oklch(0 0 0);
    --color-secondary: oklch(0.97 0 0);
    --color-secondary-foreground: oklch(0.3 0 0);
    --color-muted-foreground: oklch(0.6 0 0);
    --color-border: oklch(0.9 0 0);
    --color-card: oklch(0.98 0 0);
    --color-sidebar: oklch(0.98 0 0);
  }
  ```

### Tarea 5.2 — Actualizar `app/layout.tsx`

- [x] **Archivo a modificar:** `app/layout.tsx`
- [x] **Estado actual:** Layout con Geist fonts, metadata dice "Create Next App"
- [x] **Qué hacer:**
  - [x] Actualizar `title` a `'Groq Chat'`
  - [x] Actualizar `description` a `'Chat with a Groq-hosted language model and track token usage in real time.'`
  - [x] Eliminar imports de Geist fonts (no los necesitamos, usamos la fuente del sistema)
  - [x] Mantener estructura HTML básica: `html lang="en"`, `body antialiased`
  - [x] Asegurar que importa `./globals.css`

### Tarea 5.3 — Reescribir `app/page.tsx`

- [x] **Archivo a modificar:** `app/page.tsx`
- [x] **Estado actual:** Página con logo de Next.js, enlaces a templates y documentación
- [x] **Qué hacer:** Reemplazar TODO el contenido con:
  ```tsx
  import { ChatApp } from '@/components/chat/chat-app'

  export default function Page() {
    return <ChatApp />
  }
  ```

---

## 🏁 FASE 6 — Verificación y Pruebas

> **Objetivo:** Verificar que todo funciona correctamente y que se cumplen todos los requisitos.
>
> **Contexto:** Todos los componentes están creados y conectados. La aplicación debería estar completamente funcional. Ahora la probamos paso a paso.

### Tarea 6.1 — Verificar que compila sin errores

- [x] Ejecutar `npm run build`
- [x] **Resultado esperado:** Build exitoso sin errores de TypeScript
- [x] **Si falla:** Revisar errores y corregir

### Tarea 6.2 — Verificar que el linting pasa

- [x] Ejecutar `npm run lint`
- [x] **Resultado esperado:** Sin errores de linting
- [x] **Nota:** La carpeta `referencia/` debe estar ignorada

### Tarea 6.3 — Arrancar el servidor de desarrollo

- [x] Ejecutar `npm run dev`
- [x] **Resultado esperado:** Servidor arranca en `http://localhost:3000`

### Tarea 6.4 — Probar la interfaz visual

- [ ] Abrir `http://localhost:3000`
- [ ] **Verificar:**
  - [ ] La interfaz ocupa todo el viewport
  - [ ] Header con "Groq Chat" y botón "Clear conversation" (deshabilitado)
  - [ ] Mensaje central: "Start a conversation"
  - [ ] Sidebar visible con 4 cards en 0
  - [ ] Input bar abajo con placeholder "Type your message..."

### Tarea 6.5 — Probar envío de mensaje

- [ ] Escribir un mensaje y presionar Enter
- [ ] **Verificar:**
  - [ ] Aparece burbuja azul del usuario a la derecha
  - [ ] Aparece indicador "Thinking..." con dots animados
  - [ ] Input y botón se deshabilitan durante la carga
  - [ ] Aparece respuesta del assistant a la izquierda
  - [ ] Las métricas en la sidebar se actualizan con valores > 0
  - [ ] El tiempo de respuesta aparece en formato `X.XXs`

### Tarea 6.6 — Probar acumulación de tokens

- [ ] Enviar varios mensajes
- [ ] **Verificar:**
  - [ ] Los tokens de prompt se acumulan
  - [ ] Los tokens de completado se acumulan
  - [ ] El total combinado aumenta
  - [ ] El tiempo de respuesta muestra el último valor

### Tarea 6.7 — Probar persistencia

- [ ] Enviar algunos mensajes
- [ ] Recargar la página (`F5`)
- [ ] **Verificar:** Los mensajes anteriores siguen en pantalla y las métricas se mantienen

### Tarea 6.8 — Probar botón "Clear conversation"

- [ ] Tener algunos mensajes en pantalla
- [ ] Click en "Clear conversation"
- [ ] **Verificar:**
  - [ ] Todos los mensajes desaparecen
  - [ ] Las estadísticas vuelven a 0
  - [ ] El botón "Clear conversation" se deshabilita
  - [ ] Al recargar la página, no hay mensajes guardados

### Tarea 6.9 — Probar botón "Reset statistics"

- [ ] Tener algunas métricas acumuladas
- [ ] Click en "Reset statistics"
- [ ] **Verificar:** Stats vuelven a 0, pero los mensajes se conservan

### Tarea 6.10 — Probar manejo de errores

- [ ] **Opción A (error 401):** Temporalmente modificar la API Key en `.env` por una inválida
  - [ ] Enviar mensaje → debe aparecer banner "Error de autenticación"
  - [ ] Click en `✕` → el banner desaparece
  - [ ] Restaurar API Key correcta
- [ ] **Opción B (error de red):** Desconectar internet o bloquear la URL de Groq
  - [ ] Enviar mensaje → debe aparecer banner de error de conexión
- [ ] **Verificar:** Los errores se muestran como mensajes legibles, no como texto técnico

### Tarea 6.11 — Probar modelo correcto

- [ ] Enviar un mensaje y recibir respuesta
- [ ] **Verificar:** En las burbujas de assistant aparece `qwen/qwen3.8-27b` como label

### Tarea 6.12 — Probar responsive

- [ ] Reducir el ancho de la ventana a < 768px
- [ ] **Verificar:**
  - [ ] La sidebar se mueve debajo del chat
  - [ ] Las métricas se muestran en grid de 2 columnas
  - [ ] El label del modelo se oculta en móvil

---

## 🎯 Resumen de Progreso

### Fase 0 — Preparación
- [x] 0.1 Excluir referencia/ de TypeScript
- [x] 0.2 Excluir referencia/ de ESLint
- [x] 0.3 Verificar API Key

### Fase 1 — Fundación
- [x] 1.1 Crear types.ts

### Fase 2 — Componentes Atómicos
- [x] 2.1 Crear message-bubble.tsx
- [x] 2.2 Crear thinking-indicator.tsx
- [x] 2.3 Crear error-banner.tsx
- [x] 2.4 Crear chat-input.tsx
- [x] 2.5 Crear stats-sidebar.tsx

### Fase 3 — Componente Compuesto
- [x] 3.1 Crear message-list.tsx

### Fase 4 — Orquestador Principal
- [x] 4.1 Crear estructura y estados de chat-app.tsx
- [x] 4.2 Implementar persistencia (localStorage)
- [x] 4.3 Implementar handleSend (fetch)
- [x] 4.4 Manejar respuesta exitosa de la API
- [x] 4.5 Manejar errores de la API
- [x] 4.6 Implementar botones de control
- [x] 4.7 Implementar layout HTML

### Fase 5 — Capa de Aplicación
- [x] 5.1 Actualizar globals.css
- [x] 5.2 Actualizar layout.tsx
- [x] 5.3 Reescribir page.tsx

### Fase 6 — Verificación
- [x] 6.1 Build sin errores
- [x] 6.2 Linting sin errores
- [x] 6.3 Arrancar servidor
- [ ] 6.4 Probar interfaz visual
- [ ] 6.5 Probar envío de mensaje
- [ ] 6.6 Probar acumulación de tokens
- [ ] 6.7 Probar persistencia
- [ ] 6.8 Probar "Clear conversation"
- [ ] 6.9 Probar "Reset statistics"
- [ ] 6.10 Probar manejo de errores
- [ ] 6.11 Probar modelo correcto
- [ ] 6.12 Probar responsive

---

> **🟢 Progreso actual:** 0/36 tareas completadas
>
> **📌 Nota:** Las tareas se completan en orden. Cada fase depende de que la anterior esté terminada. Dentro de una fase, las tareas pueden hacerse en cualquier orden salvo que se indique lo contrario.