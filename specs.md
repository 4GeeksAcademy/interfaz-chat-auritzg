# 📋 Especificaciones Técnicas — Chat Interface con Groq API

> **Contexto:** Prototipo de interfaz de chat que se comunica con un modelo de lenguaje real a través de la API de Groq, con métricas visibles de consumo de tokens y persistencia de sesión.

---

## 🏗 Arquitectura del Proyecto

### Stack Tecnológico

| Tecnología | Versión | Propósito |
|---|---|---|
| **Next.js** | ^16.4.6 | Framework web (App Router) |
| **React** | ^19.3.0 | UI con componentes cliente (`'use client'`) |
| **TypeScript** | ^5 | Tipado estricto |
| **Tailwind CSS** | ^4.3.3 | Estilos utilitarios vía `@tailwindcss/turbopack` |
| **ESLint** | ^9 | Linting con `eslint-config-next` |

### Dependencias NO instaladas (decidimos no usarlas)

| Librería | Razón |
|---|---|
| `shadcn/ui` — Componentes UI | Usamos Tailwind puro + HTML nativo |
| `base-ui/react` — Componentes base | Usamos `<button>`, `<input>` nativos con Tailwind |
| `lucide-react` — Iconos | Usamos emojis/unicode o SVG inline |
| `class-variance-authority` — Variantes CSS | Usamos `className` directamente |
| `clsx` + `tailwind-merge` — Utilidades CSS | No necesitamos merge de clases |
| `tw-animate-css` — Animaciones CSS | Usamos animaciones Tailwind nativas (`animate-pulse`) |
| `@vercel/analytics` — Analytics | No necesario para prototipo |

---

## 📁 Estructura de Carpetas

```
📁 app/
├── globals.css          ← Estilos globales + @import "tailwindcss"
├── layout.tsx           ← Layout base HTML + metadata
└── page.tsx             ← Página principal (usa ChatApp)

📁 components/
├── chat/
│   ├── types.ts         ← ChatMessage, ChatRole, SessionStats, constantes
│   ├── chat-app.tsx     ← Orquestador: useState, useEffect, fetch, localStorage
│   ├── chat-input.tsx   ← Input + botón enviar
│   ├── message-list.tsx ← Lista scrollable con auto-scroll
│   ├── message-bubble.tsx ← Burbuja user (dcha) / assistant (izda)
│   ├── thinking-indicator.tsx ← Animación "Thinking..."
│   ├── error-banner.tsx ← Banner de error con dismiss
│   └── stats-sidebar.tsx ← Panel de estadísticas de tokens
└── ui/
    └── button.tsx       ← (Opcional) Botón reutilizable con Tailwind

📁 lib/
└── utils.ts             ← (Opcional) Utilidades compartidas
```

---

## 📐 Especificaciones de Componentes

### 1. `types.ts` — Tipos y Constantes

```typescript
export type ChatRole = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: ChatRole
  content: string
}

export interface SessionStats {
  promptTokens: number
  completionTokens: number
  totalTokens: number
  responseTimeSeconds: number
}

export const MODEL_NAME = 'qwen/qwen3.8-27b'  // Modelo gratuito de Groq

export const INITIAL_STATS: SessionStats = {
  promptTokens: 0,
  completionTokens: 0,
  totalTokens: 0,
  responseTimeSeconds: 0,
}

export const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
```

### 2. `chat-app.tsx` — Componente Orquestador

**Estados (useState):**
| Estado | Tipo | Inicial |
|---|---|---|
| `messages` | `ChatMessage[]` | `[]` |
| `input` | `string` | `''` |
| `isLoading` | `boolean` | `false` |
| `error` | `string \| null` | `null` |
| `stats` | `SessionStats` | `INITIAL_STATS` |

**Efectos (useEffect):**
| Efecto | Trigger | Acción |
|---|---|---|
| Cargar historial | `useEffect([])` | `localStorage.getItem('chat-messages')` → parsear → `setMessages()` |
| Guardar historial | `useEffect([messages])` | `localStorage.setItem('chat-messages', JSON.stringify(messages))` |

**Flujo `handleSend`:**
1. `input.trim()` — validar mensaje no vacío + no loading
2. Crear `userMessage: ChatMessage` con `crypto.randomUUID()`
3. `setMessages(prev => [...prev, userMessage])`
4. `setInput('')`, `setError(null)`, `setIsLoading(true)`
5. Marcar `startTime = Date.now()`
6. Construir `body: { messages, model: MODEL_NAME }`
7. `fetch(GROQ_API_URL, { method, headers, body })` con `async/await`
8. Validar `response.ok` — si no, lanzar error con mensaje legible
9. Parsear `data = await response.json()`
10. Extraer `assistantContent = data.choices[0].message.content`
11. Extraer `usage = data.usage` → `{ prompt_tokens, completion_tokens, total_tokens }`
12. Calcular `responseTime = (Date.now() - startTime) / 1000`
13. Acumular stats: `prevStats + newUsage + responseTime`
14. Crear `assistantMessage: ChatMessage` con `crypto.randomUUID()`
15. `setMessages(prev => [...prev, assistantMessage])`
16. `setStats(newStats)`, `setIsLoading(false)`

**Manejo de errores:**
- `response.status === 401` → "Error de autenticación. Verifica tu API Key de Groq."
- `response.status === 429` → "Demasiadas solicitudes. Espera un momento antes de enviar otro mensaje."
- `response.status >= 500` → "Error en el servidor de Groq. Intenta de nuevo más tarde."
- Error de red → "No se pudo conectar con la API de Groq. Verifica tu conexión a internet."
- Cualquier otro error → `data.error?.message || 'Error desconocido al comunicarse con la API'`

**Botón "Borrar conversación":**
- `setMessages([])`, `setError(null)`, `setStats(INITIAL_STATS)`, `localStorage.removeItem('chat-messages')`
- Deshabilitado cuando `messages.length === 0`

### 3. `chat-input.tsx` — Input + Botón

| Propiedad | Especificación |
|---|---|
| Layout | `flex items-center gap-2` con borde superior |
| Label | `sr-only` con htmlFor="chat-input" |
| Input | `type="text"`, placeholder "Type your message..." |
| Input clases | `flex-1`, `rounded-full`, `focus-visible:ring-2` |
| Botón | `type="submit"`, deshabilitado si `value.trim().length === 0` |
| Enter | `onKeyDown` → si `key === 'Enter'` → `onSend()` |
| Disabled | Input y botón `disabled` cuando `isLoading === true` |
| Icono | Emoji `➤` o `→` o texto "Send" |

### 4. `message-list.tsx` — Lista de Mensajes

| Propiedad | Especificación |
|---|---|
| Contenedor | `overflow-y-auto`, altura flexible (`flex-1`) |
| Estado vacío | Mensaje "Start a conversation" con descripción |
| Auto-scroll | `useRef` al final + `scrollIntoView({ behavior: 'smooth' })` |
| Lista | `<ol>` con `aria-label="Conversation"` |
| Cada mensaje | `MessageBubble` con `key={message.id}` |
| Loading | `ThinkingIndicator` al final si `isLoading === true` |

### 5. `message-bubble.tsx` — Burbuja de Mensaje

| Propiedad | User | Assistant |
|---|---|---|
| Alineación | `items-end` (derecha) | `items-start` (izquierda) |
| Color fondo | `bg-blue-600` | `bg-secondary` |
| Color texto | `text-white` | `text-secondary-foreground` |
| Border radius | `rounded-2xl rounded-br-sm` | `rounded-2xl rounded-bl-sm` |
| Label modelo | No muestra | Muestra `MODEL_NAME` arriba en `font-mono text-[11px]` |
| Ancho máx | `max-w-[85%]` (md: `max-w-[70%]`) |
| Texto | `whitespace-pre-wrap break-words` |
| SR-only | `<span className="sr-only">You: </span>` o `Assistant: ` |

### 6. `thinking-indicator.tsx` — Indicador de Carga

| Propiedad | Especificación |
|---|---|
| Role | `role="status" aria-live="polite"` |
| Estilo | Misma apariencia que burbuja assistant |
| Label | `MODEL_NAME` arriba |
| Texto | "Thinking" + 3 dots animados |
| Animación | `animate-pulse` con `[animation-delay:0ms]`, `[animation-delay:200ms]`, `[animation-delay:400ms]` |

### 7. `error-banner.tsx` — Banner de Error

| Propiedad | Especificación |
|---|---|
| Role | `role="alert"` |
| Colores | `bg-orange-500/10 border-orange-500/40 text-orange-200` |
| Icono | `⚠️` |
| Botón dismiss | `✕` con `aria-label="Dismiss error"` |
| Posición | Debajo del header, con `mx-4 mt-3` |

### 8. `stats-sidebar.tsx` — Panel de Métricas

| Métrica | Label | Fuente |
|---|---|---|
| Prompt tokens | "Prompt tokens" | `usage.prompt_tokens` (acumulado) |
| Completion tokens | "Completion tokens" | `usage.completion_tokens` (acumulado) |
| Total tokens | "Total tokens" | `usage.total_tokens` (acumulado, **bold + larger**) |
| Tiempo respuesta | "Response time" | `(Date.now() - startTime) / 1000` formateado `X.XXs` |

**Layout sidebar:**
- `md:w-[280px]`, `bg-sidebar`, borde izquierdo en md
- Título: "Session statistics"
- Cards en grid: `grid-cols-2` (md: `grid-cols-1`)
- Botón "Reset statistics" al final (md: `mt-auto`)

---

## 🔌 Especificaciones de la API

### Endpoint

```
POST https://api.groq.com/openai/v1/chat/completions
```

### Headers

```
Authorization: Bearer ${GROQ_API_KEY}
Content-Type: application/json
```

### Body

```json
{
  "messages": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ],
  "model": "qwen/qwen3.8-27b"
}
```

### Response (esperada)

```json
{
  "id": "chatcmpl-...",
  "object": "chat.completion",
  "created": 1234567890,
  "model": "qwen/qwen3.8-27b",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "Respuesta de la IA..."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 45,
    "completion_tokens": 120,
    "total_tokens": 165,
    "prompt_time": 0.012,
    "completion_time": 0.045,
    "total_time": 0.057
  }
}
```

### Manejo de Errores (HTTP Status)

| Código | Mensaje para el usuario |
|---|---|
| `401` | "Error de autenticación. Verifica que tu API Key de Groq sea correcta." |
| `429` | "Demasiadas solicitudes. Espera un momento antes de enviar otro mensaje." |
| `5xx` | "El servidor de Groq está teniendo problemas. Intenta de nuevo más tarde." |
| Sin conexión | "No se pudo conectar con la API. Verifica tu conexión a internet." |

---

## 💾 Persistencia (localStorage)

| Clave | Valor | Cuándo se guarda |
|---|---|---|
| `chat-messages` | `JSON.stringify(ChatMessage[])` | Después de cada nuevo mensaje (vía `useEffect`) |
| — | — | Se carga al montar el componente (vía `useEffect([])`) |

**Al borrar conversación:**
- `localStorage.removeItem('chat-messages')`
- `setMessages([])`
- `setStats(INITIAL_STATS)`
- `setError(null)`

---

## 🔄 Flujo Completo de la Aplicación

```
1. [useEffect] Cargar historial desde localStorage
       ↓
2. Usuario escribe mensaje + Enter/Botón
       ↓
3. handleSend()
   ├─ Validar input
   ├─ Crear userMessage → setMessages()
   ├─ setInput(''), setIsLoading(true)
   ├─ Marcar startTime
   ├─ fetch() a Groq API con historial completo
   │   ├─ ✅ Éxito → parsear response
   │   │   ├─ Extraer assistantContent
   │   │   ├─ Extraer usage (prompt_tokens, completion_tokens, total_tokens)
   │   │   ├─ Calcular responseTime
   │   │   ├─ Acumular stats
   │   │   ├─ Crear assistantMessage → setMessages()
   │   │   └─ setStats(), setIsLoading(false)
   │   └─ ❌ Error → setError(mensaje legible), setIsLoading(false)
   └─ [useEffect] Guardar historial en localStorage
       ↓
4. UI se actualiza:
   ├─ Nuevos mensajes visibles (scroll automático)
   ├─ Sidebar con tokens actualizados
   └─ Input habilitado de nuevo
```

---

## 🎨 Guía de Estilos (Tailwind CSS)

### Layout General
```css
/* Contenedor principal */
.h-dvh.flex.flex-col.md:flex-row

/* Sidebar */
.md:w-[280px].bg-sidebar.md:border-l
```

### Paleta de Colores
| Variable CSS | Uso |
|---|---|
| `bg-background` | Fondo principal |
| `text-foreground` | Texto principal |
| `text-muted-foreground` | Texto secundario |
| `bg-secondary` | Fondo burbuja assistant |
| `bg-blue-600` | Fondo burbuja user |
| `text-white` | Texto burbuja user |
| `bg-orange-500/10` | Fondo banner error |
| `border-orange-500/40` | Borde banner error |
| `text-orange-200` | Texto banner error |
| `border-border` | Bordes de sección |
| `bg-card` | Fondo de cards métricas |

### Responsive
| Breakpoint | Comportamiento |
|---|---|
| `< md (768px)` | Sidebar abajo, grid 2 columnas |
| `>= md (768px)` | Sidebar derecha 280px, grid 1 columna |

---

## ✅ Checklist de Implementación

- [ ] **types.ts** — Tipos, constantes, URL
- [ ] **chat-app.tsx** — useState, useEffect, fetch, acumulación, errores
- [ ] **chat-input.tsx** — Input + botón + validación
- [ ] **message-list.tsx** — Scroll + estados vacío/carga
- [ ] **message-bubble.tsx** — Burbujas diferenciadas
- [ ] **thinking-indicator.tsx** — Animación "Thinking..."
- [ ] **error-banner.tsx** — Banner con dismiss
- [ ] **stats-sidebar.tsx** — 4 métricas + reset
- [ ] **page.tsx** — Integrar ChatApp
- [ ] **layout.tsx** — Ajustar metadata
- [ ] **globals.css** — Ajustar estilos globales
- [ ] **Verificar .env** — Confirmar NEXT_PUBLIC_GROQ_API_KEY
- [ ] **Probar** — `npm run dev` + test manual