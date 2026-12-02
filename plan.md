# Plan de Implementación — Chat Interface con Groq API

> **Documento maestro** que integra requisitos, referencia, guía y especificaciones técnicas en un plan de acción paso a paso.

---

## 📋 Índice

1. [Visión General](#-visión-general)
2. [Fuentes y Referencias](#-fuentes-y-referencias)
3. [Estructura Final del Proyecto](#-estructura-final-del-proyecto)
4. [Checklist de Requisitos vs Implementación](#-checklist-de-requisitos-vs-implementación)
5. [Fase 0 — Preparación del Entorno](#-fase-0--preparación-del-entorno)
6. [Fase 1 — Fundación: Tipos y Constantes](#-fase-1--fundación-tipos-y-constantes)
7. [Fase 2 — Componentes Atómicos](#-fase-2--componentes-atómicos)
8. [Fase 3 — Componente Compuesto: Lista de Mensajes](#-fase-3--componente-compuesto-lista-de-mensajes)
9. [Fase 4 — Orquestador Principal](#-fase-4--orquestador-principal)
10. [Fase 5 — Capa de Aplicación](#-fase-5--capa-de-aplicación-app-router)
11. [Fase 6 — Verificación y Pruebas](#-fase-6--verificación-y-pruebas)
12. [Resumen de Archivos](#-resumen-de-archivos)

---

## 🎯 Visión General

Construir un **prototipo de interfaz de chat** en React/Next.js que se comunique con un modelo de lenguaje real a través de la API de Groq, con métricas visibles de consumo de tokens y persistencia de sesión.

### Stack Tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| Next.js | ^16.4.6 | Framework (App Router) |
| React | ^19.3.0 | UI con componentes `'use client'` |
| TypeScript | ^5 | Tipado estricto |
| Tailwind CSS | ^4.3.3 | Estilos vía `@tailwindcss/turbopack` |
| ESLint | ^9 | Linting |

### Stack NO utilizado (aunque aparece en referencia)

| Librería | Motivo |
|---|---|
| `shadcn/ui` | Usamos Tailwind puro + HTML nativo |
| `base-ui/react` | Usamos `<button>`/`<input>` nativos |
| `lucide-react` | Usamos emojis/unicode |
| `class-variance-authority` | Usamos `className` directamente |
| `clsx` + `tailwind-merge` | No necesario |
| `tw-animate-css` | Usamos `animate-pulse` nativo de Tailwind |
| `@vercel/analytics` | No necesario para prototipo |

---

## 📚 Fuentes y Referencias

### Documentos de origen

| Documento | Rol en el plan |
|---|---|
| **`requisitos.md`** | ✅ **Qué** hay que construir — lista maestra de requisitos |
| **`chat-guide.md`** | ✅ **Para qué** — contexto del proyecto, brief del lead, criterios de evaluación |
| **`referencia/`** | ✅ **Inspiración** — estructura de componentes, patrones de código (NO se copia) |
| **`specs.md`** | ✅ **Cómo** — especificaciones técnicas detalladas de cada componente |

### Política respecto a `referencia/`

> **⚠️ IMPORTANTE:** La carpeta `referencia/` es solo para estudio. No se declara como parte del proyecto final, no se copia su código directamente, y se excluye del build de TypeScript y ESLint para que no genere errores. Todo el código del proyecto se escribe desde cero en la raíz del workspace.

---

## 📁 Estructura Final del Proyecto

```
📁 /workspaces/interfaz-chat-auritzg/
│
├── 📄 plan.md                    ← PLAN DE IMPLEMENTACIÓN (este archivo)
├── 📄 specs.md                   ← Especificaciones técnicas detalladas
├── 📄 requisitos.md              ← Requisitos del proyecto (no se toca)
├── 📄 chat-guide.md              ← Guía del proyecto (no se toca)
├── 📄 README.md                  ← Readme de create-next-app (se actualizará)
│
├── 📄 .env                       ← API Key (NEXT_PUBLIC_GROQ_API_KEY)
├── 📄 .gitignore                 ← Ignora .env*, node_modules, .next/, referencia?
├── 📄 package.json               ← Dependencias (next, react, tailwindcss, eslint)
├── 📄 next.config.ts             ← Config Next.js + Tailwind turbopack
├── 📄 tsconfig.json              ← MODIFICADO: excluye "referencia"
├── 📄 eslint.config.mjs          ← MODIFICADO: ignora "referencia/**"
│
├── 📁 app/
│   ├── 📄 globals.css            ← NUEVO: @import "tailwindcss" + paleta de colores
│   ├── 📄 layout.tsx             ← MODIFICADO: metadata actualizada
│   └── 📄 page.tsx               ← NUEVO: llama a ChatApp
│
├── 📁 components/
│   └── 📁 chat/
│       ├── 📄 types.ts           ← NUEVO: ChatMessage, SessionStats, constantes
│       ├── 📄 chat-app.tsx       ← NUEVO: orquestador principal
│       ├── 📄 chat-input.tsx     ← NUEVO: input + botón enviar
│       ├── 📄 message-list.tsx   ← NUEVO: lista scrollable
│       ├── 📄 message-bubble.tsx ← NUEVO: burbuja user/assistant
│       ├── 📄 thinking-indicator.tsx ← NUEVO: animación "Thinking..."
│       ├── 📄 error-banner.tsx   ← NUEVO: banner de error
│       └── 📄 stats-sidebar.tsx  ← NUEVO: panel de métricas
│
├── 📁 node_modules/              ← Ya existe (npm install)
├── 📁 public/                    ← Assets estáticos
├── 📁 .next/                     ← Build (en .gitignore)
│
└── 📁 referencia/                ← 🚫 EXCLUIDA del build, solo como referencia visual
```

---

## ✅ Checklist de Requisitos vs Implementación

Cada requisito de `requisitos.md` está mapeado a la fase y archivo donde se implementa.

### Cuenta y configuración ✅ (YA COMPLETADO)

| # | Requisito | Estado | Dónde |
|---|---|---|---|
| 1.1 | Crear cuenta en Groq | ✅ Listo | Consola de Groq |
| 1.2 | Generar API Key en `.env` | ✅ Listo | `.env`: `NEXT_PUBLIC_GROQ_API_KEY` |
| 1.3 | Confirmar clave con fetch de prueba | ✅ Listo | Verificado manualmente |

### Interfaz de chat — Mapeo a implementación

| # | Requisito | Fase | Archivo(s) | Línea(s) clave |
|---|---|---|---|---|
| 2.1 | Campo de texto + botón de envío | **Fase 2.4** | `chat-input.tsx` | Input `type="text"`, botón submit, placeholder |
| 2.2 | Disparar llamada a la API | **Fase 4.1** | `chat-app.tsx` | `handleSend()` → `fetch()` |
| 2.3 | Historial diferenciado visualmente | **Fase 2.1** | `message-bubble.tsx` | Burbuja azul dcha (user) / gris izda (assistant) |
| 2.4 | `useState` para mensajes e input | **Fase 4.1** | `chat-app.tsx` | `messages`, `input`, `isLoading`, `error`, `stats` |
| 2.5 | Enviar historial completo a la API | **Fase 4.1** | `chat-app.tsx` | Body del fetch: `{ messages: historialCompleto, model }` |
| 2.6 | Usar modelo Llama 3 / qwen de Groq | **Fase 1.1** | `types.ts` | `MODEL_NAME = 'qwen/qwen3.8-27b'` |
| 2.7 | Headers manuales en fetch | **Fase 4.1** | `chat-app.tsx` | `Authorization: Bearer`, `Content-Type: application/json` |

### Promesas y flujo asíncrono

| # | Requisito | Fase | Archivo(s) | Detalle |
|---|---|---|---|---|
| 3.1 | `async/await` en fetch | **Fase 4.1** | `chat-app.tsx` | `handleSend` es `async`, usa `await fetch()` |
| 3.2 | Indicador de carga "pensando..." | **Fase 2.2** + 3.1 | `thinking-indicator.tsx`, `message-list.tsx` | Animación dots + `isLoading` con useState |
| 3.3 | Capturar errores HTTP no 2xx | **Fase 4.1** | `chat-app.tsx` | Mapeo status → mensaje legible + `ErrorBanner` |

### Panel de uso de tokens y métricas

| # | Requisito | Fase | Archivo(s) | Detalle |
|---|---|---|---|---|
| 4.1 | Leer objeto `usage` de respuesta | **Fase 4.1** | `chat-app.tsx` | `data.usage.prompt_tokens`, etc. |
| 4.2 | Acumular tokens de prompt | **Fase 4.1** | `chat-app.tsx` | `prev.promptTokens + usage.prompt_tokens` |
| 4.3 | Acumular tokens de completado | **Fase 4.1** | `chat-app.tsx` | `prev.completionTokens + usage.completion_tokens` |
| 4.4 | Mostrar total combinado | **Fase 2.5** | `stats-sidebar.tsx` | `promptTokens + completionTokens` destacado |
| 4.5 | Métrica adicional (response time) | **Fase 2.5** + 4.1 | `stats-sidebar.tsx`, `chat-app.tsx` | `(Date.now() - startTime) / 1000` en formato `X.XXs` |

### Persistencia de sesión

| # | Requisito | Fase | Archivo(s) | Detalle |
|---|---|---|---|---|
| 5.1 | `useEffect` cargar historial | **Fase 4.1** | `chat-app.tsx` | `useEffect(() => { ... }, [])` |
| 5.2 | Guardar en localStorage tras cada mensaje | **Fase 4.1** | `chat-app.tsx` | `useEffect(() => { ... }, [messages])` |
| 5.3 | Botón "Borrar conversación" | **Fase 4.1** | `chat-app.tsx` | Limpia messages, stats, localStorage |

### Criterios de evaluación (de chat-guide.md)

| # | Criterio | Dónde se cumple |
|---|---|---|
| E.1 | Headers `Authorization: Bearer` y `Content-Type` en cada fetch | `chat-app.tsx` — `handleSend()` |
| E.2 | Historial completo enviado en cada llamada (stateless) | `chat-app.tsx` — body del fetch con `messages` completo |
| E.3 | `async/await` + estado de carga | `chat-app.tsx` + `thinking-indicator.tsx` |
| E.4 | Errores capturados como mensajes comprensibles | `chat-app.tsx` + `error-banner.tsx` |
| E.5 | `useState` para mensajes, carga y métricas | `chat-app.tsx` — 5 estados |
| E.6 | `useEffect` para localStorage | `chat-app.tsx` — 2 efectos |
| E.7 | Tokens acumulados y mostrados correctamente | `chat-app.tsx` + `stats-sidebar.tsx` |
| E.8 | Persistencia tras recarga + botón borrar | `chat-app.tsx` — localStorage + clear |
| E.9 | Métrica adicional visible (response time) | `stats-sidebar.tsx` — "Response time" |

---

## 🔷 FASE 0 — Preparación del Entorno

> **Objetivo:** Aislar `referencia/` para que no interfiera con el build y preparar el proyecto.

### Paso 0.1 — Excluir `referencia/` de TypeScript

**Archivo:** `tsconfig.json`  
**Qué hacer:** Añadir `"referencia"` al array `"exclude"`

```json
"exclude": ["node_modules", "referencia"]
```

**Por qué:** Si TypeScript intenta compilar los archivos de `referencia/`, fallará porque usan dependencias (`shadcn/ui`, `base-ui/react`, etc.) que no están instaladas en nuestro proyecto.

---

### Paso 0.2 — Excluir `referencia/` de ESLint

**Archivo:** `eslint.config.mjs`  
**Qué hacer:** Añadir `"referencia/**"` al array de `globalIgnores()`

```js
globalIgnores([
  ".next/**",
  "out/**",
  "build/**",
  "next-env.d.ts",
  "referencia/**",   // ← AÑADIR
]),
```

**Por qué:** ESLint analizaría los archivos de referencia llenos de errores por dependencias faltantes.

---

### Paso 0.3 — Verificar API Key

**Archivo:** `.env`  
**Qué hacer:** Confirmar que existe la variable

```
NEXT_PUBLIC_GROQ_API_KEY=gsk_...
```

**Criterio de éxito:** El archivo existe y no está vacío.

---

### ✅ Criterio de éxito de Fase 0

```bash
npm run dev    # Arranca sin errores de compilación
npm run lint   # Sin errores de la carpeta referencia/
```

---

## 🔷 FASE 1 — Fundación: Tipos y Constantes

> **Objetivo:** Definir la base de datos del sistema que todos los componentes compartirán.

### Paso 1.1 — Crear `components/chat/types.ts` 🆕

**Dependencias:** Ninguna  
**Referencia:** `referencia/components/chat/types.ts` (solo como inspiración, NO copiar)

**Contenido:**

| Símbolo | Tipo | Propósito |
|---|---|---|
| `ChatRole` | `'user' \| 'assistant'` | Roles de los participantes |
| `ChatMessage` | `{ id: string, role: ChatRole, content: string }` | Mensaje individual |
| `SessionStats` | `{ promptTokens, completionTokens, totalTokens, responseTimeSeconds }` | Métricas acumuladas de la sesión |
| `MODEL_NAME` | constante | `'qwen/qwen3.8-27b'` (modelo gratuito de Groq) |
| `INITIAL_STATS` | `SessionStats` | Todos los valores a 0 |
| `GROQ_API_URL` | constante | `'https://api.groq.com/openai/v1/chat/completions'` |

**Diferencias clave con la referencia:**
- Referencia usa `responseTimeSeconds` sin `totalTokens` → Nosotros añadimos `totalTokens` para tracking más completo
- Referencia usa `MODEL_NAME = 'qwen/qwen3.8-27b'` → Nosotros usamos `'qwen/qwen3.8-27b'` (según brief del lead)
- Referencia tiene `GROQ_API_KEY` hardcodeada → Nosotros usamos variable de entorno

---

## 🔷 FASE 2 — Componentes Atómicos

> **Objetivo:** Construir cada pieza visual independiente. Pueden crearse en el orden que se prefiera porque no dependen entre sí.

---

### Paso 2.1 — `components/chat/message-bubble.tsx` 🆕

**Dependencias:** `types.ts`  
**Referencia:** `referencia/components/chat/message-bubble.tsx`  
**Props:** `{ message: ChatMessage }`

**Comportamiento esperado:**

| Propiedad | User | Assistant |
|---|---|---|
| Alineación horizontal | `items-end` (derecha) | `items-start` (izquierda) |
| Color de fondo | `bg-blue-600` | `bg-gray-100` (o `bg-secondary`) |
| Color de texto | `text-white` | `text-gray-900` |
| Border radius | `rounded-2xl rounded-br-sm` | `rounded-2xl rounded-bl-sm` |
| Label sobre el mensaje | ❌ No | ✅ Muestra `MODEL_NAME` en `font-mono text-[11px]` |
| Ancho máximo | `max-w-[85%]` md:`max-w-[70%]` | igual |
| Screen reader | `<span className="sr-only">You: </span>` | `Assistant: ` |

**Lo que NO copiamos de la referencia:**
- ❌ `import { cn } from '@/lib/utils'` — no tenemos ese helper
- ❌ `rounded-br-sm` usa nomenclatura shadcn — usamos clases estándar de Tailwind

---

### Paso 2.2 — `components/chat/thinking-indicator.tsx` 🆕

**Dependencias:** `types.ts`  
**Referencia:** `referencia/components/chat/thinking-indicator.tsx`

**Comportamiento esperado:**
- `role="status" aria-live="polite"` para accesibilidad
- Apariencia idéntica a burbuja de assistant (mismo background, border-radius, label con `MODEL_NAME`)
- Texto: "Thinking"
- 3 dots animados con `animate-pulse` y `animation-delay` escalonado (0ms, 200ms, 400ms)

**Lo que NO copiamos de la referencia:**
- ❌ Sintaxis `[animation-delay:0ms]` de shadcn — usamos `style` inline o clases `delay-*` personalizadas

---

### Paso 2.3 — `components/chat/error-banner.tsx` 🆕

**Dependencias:** Ninguna  
**Referencia:** `referencia/components/chat/error-banner.tsx`

**Comportamiento esperado:**
- `role="alert"` para accesibilidad
- Fondo: `bg-red-50/10` o naranja
- Borde: `border-red-500/40`
- Texto: `text-red-800` o naranja
- Icono: `⚠️` (unicode, sin librería de iconos)
- Botón dismiss: `✕` con `aria-label="Dismiss error"`
- Posicionado debajo del header

**Lo que NO copiamos de la referencia:**
- ❌ `import { AlertTriangle, X } from 'lucide-react'` — no tenemos lucide-react
- ❌ Clases de color `text-orange-200` — usamos clases estándar red-*

---

### Paso 2.4 — `components/chat/chat-input.tsx` 🆕

**Dependencias:** Ninguna  
**Referencia:** `referencia/components/chat/chat-input.tsx`

**Props:** `{ value: string, onChange: (v: string) => void, onSend: () => void, disabled: boolean }`

**Comportamiento esperado:**
- `<form>` con `onSubmit` que previene refresh
- Label `sr-only` con `htmlFor="chat-input"`
- Input `type="text"` con placeholder "Type your message..."
- Clases: `flex-1`, `rounded-full`, `focus-visible:ring-2`
- Botón "Send" `type="submit"`, deshabilitado si `value.trim().length === 0` o `disabled === true`
- Enter → `handleKeyDown` → `onSend()` (excepto durante IME composition asiático)

**Lo que NO copiamos de la referencia:**
- ❌ `import { SendHorizontal } from 'lucide-react'` — usamos texto "Send" o emoji `➤`
- ❌ `import { Button } from '@/components/ui/button'` — usamos `<button>` nativo

---

### Paso 2.5 — `components/chat/stats-sidebar.tsx` 🆕

**Dependencias:** `types.ts`  
**Referencia:** `referencia/components/chat/stats-sidebar.tsx`

**Props:** `{ stats: SessionStats, onReset: () => void }`

**Comportamiento esperado:**

| Métrica | Label | Valor |
|---|---|---|
| Prompt tokens | "Prompt tokens" | `stats.promptTokens.toLocaleString()` |
| Completion tokens | "Completion tokens" | `stats.completionTokens.toLocaleString()` |
| Total tokens | "Total tokens" | `(prompt + completion).toLocaleString()` — **destacado** (bold, larger) |
| Response time | "Response time" | `${stats.responseTimeSeconds.toFixed(2)}s` |

**Layout:**
- Sidebar: `md:w-[280px]`, borde izquierdo en desktop, borde superior en móvil
- Título: "Session statistics"
- Grid: `grid-cols-2` (móvil), `md:grid-cols-1` (desktop)
- Cada card: `rounded-xl border p-4`
- Botón "Reset statistics" al final (`md:mt-auto`)

**Lo que NO copiamos de la referencia:**
- ❌ `import { cn } from '@/lib/utils'` — clases directamente
- ❌ `emphasized && 'border-blue-500/40 bg-blue-500/5'` — lo hacemos con lógica inline sin helper

---

## 🔷 FASE 3 — Componente Compuesto: Lista de Mensajes

### Paso 3.1 — `components/chat/message-list.tsx` 🆕

**Dependencias:** `message-bubble.tsx`, `thinking-indicator.tsx`, `types.ts`  
**Referencia:** `referencia/components/chat/message-list.tsx`

**Props:** `{ messages: ChatMessage[], isLoading: boolean }`

**Comportamiento esperado:**
- Estado vacío (`messages.length === 0 && !isLoading`): texto "Start a conversation" + descripción del sidebar
- Estado con mensajes: `<ol>` con `aria-label="Conversation"`
- Auto-scroll: `useRef<HTMLDivElement>` + `scrollIntoView({ behavior: 'smooth' })`
- Cada mensaje: `<MessageBubble key={message.id} message={message} />`
- Si `isLoading`: `<ThinkingIndicator />` al final de la lista
- Contenedor: `flex-1 overflow-y-auto`

---

## 🔷 FASE 4 — Orquestador Principal

### Paso 4.1 — `components/chat/chat-app.tsx` 🆕

**Dependencias:** TODOS los componentes anteriores + `types.ts`  
**Referencia:** `referencia/components/chat/chat-app.tsx`

**Este es el componente central. Implementa:**

#### Estados (useState) — 5 variables

| Estado | Tipo | Inicial | Propósito |
|---|---|---|---|
| `messages` | `ChatMessage[]` | `[]` | Historial completo de la conversación |
| `input` | `string` | `''` | Valor actual del campo de texto |
| `isLoading` | `boolean` | `false` | Controla indicador de carga y disabled |
| `error` | `string \| null` | `null` | Mensaje de error a mostrar |
| `stats` | `SessionStats` | `INITIAL_STATS` | Métricas acumuladas de la sesión |

#### Efectos (useEffect) — 2 efectos

| # | Evento disparador | Acción |
|---|---|---|
| 1 | `useEffect([], [])` — al montar componente | `localStorage.getItem('chat-messages')` → parsear JSON → `setMessages()` |
| 2 | `useEffect([messages], [messages])` — tras cada cambio en messages | `localStorage.setItem('chat-messages', JSON.stringify(messages))` |

#### Flujo `handleSend` (async)

```
1. Validar: input.trim() no vacío y !isLoading
       ↓
2. Crear userMessage: { id: crypto.randomUUID(), role: 'user', content }
       ↓
3. Actualizar estado:
   - setMessages([...prev, userMessage])
   - setInput('')
   - setError(null)
   - setIsLoading(true)
       ↓
4. Marcar startTime = Date.now()
       ↓
5. Construir body del fetch:
   {
     messages: messages.concat(userMessage).map(({ role, content }) => ({ role, content })),
     model: MODEL_NAME
   }
       ↓
6. fetch(GROQ_API_URL, {
     method: 'POST',
     headers: {
       'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GROQ_API_KEY}`,
       'Content-Type': 'application/json'
     },
     body: JSON.stringify(body)
   })
       ↓
7. Verificar response.ok:
   ├── ✅ Sí → continuar
   └── ❌ No → determinar mensaje según status y lanzar error
       ↓
8. Parsear data = await response.json()
       ↓
9. Extraer:
   - assistantContent = data.choices[0].message.content
   - usage = data.usage (prompt_tokens, completion_tokens, total_tokens)
       ↓
10. Calcular responseTime = (Date.now() - startTime) / 1000
       ↓
11. Acumular stats:
    setStats(prev => ({
      promptTokens: prev.promptTokens + (usage?.prompt_tokens ?? 0),
      completionTokens: prev.completionTokens + (usage?.completion_tokens ?? 0),
      totalTokens: prev.totalTokens + (usage?.total_tokens ?? 0),
      responseTimeSeconds: responseTime
    }))
       ↓
12. Crear assistantMessage: { id: crypto.randomUUID(), role: 'assistant', content: assistantContent }
       ↓
13. setMessages([...prev, assistantMessage])
       ↓
14. setIsLoading(false)
       ↓
15. (useEffect dispara guardado en localStorage automáticamente)
```

#### Manejo de errores por código HTTP

| Código | Mensaje para el usuario |
|---|---|
| `401` | "Error de autenticación. Verifica que tu API Key de Groq sea correcta." |
| `429` | "Demasiadas solicitudes. Espera un momento antes de enviar otro mensaje." |
| `5xx` | "El servidor de Groq está teniendo problemas. Intenta de nuevo más tarde." |
| Sin conexión (net::ERR) | "No se pudo conectar con la API. Verifica tu conexión a internet." |
| Otro código | `data.error?.message` o "Error desconocido al comunicarse con la API." |

#### Botón "Clear conversation"

- Deshabilitado si `messages.length === 0`
- Acción: `setMessages([])`, `setError(null)`, `setStats(INITIAL_STATS)`, `localStorage.removeItem('chat-messages')`

#### Botón "Reset statistics"

- Acción: `setStats(INITIAL_STATS)`

#### Layout HTML

```
┌──────────────────────────────────────────────┐
│  ● Groq Chat              [Clear conversation] │
├────────────────────────┬─────────────────────┤
│                        │                     │
│   (error banner)       │                     │
│                        │                     │
│   ┌──────────────────┐ │  Session statistics │
│   │ Message bubbles   │ │  ┌───┐ ┌───┐      │
│   │ (scrollable)      │ │  │ P │ │ C │      │
│   │                   │ │  └───┘ └───┘      │
│   └──────────────────┘ │  ┌──────────┐      │
│                        │  │  Total   │      │
│   [Thinking...]        │  └──────────┘      │
│                        │  ┌──────────┐      │
│                        │  │ Resp. t. │      │
│                        │  └──────────┘      │
│                        │  [Reset statistics] │
├────────────────────────┴─────────────────────┤
│  [Type your message...____________]  [Send]   │
└──────────────────────────────────────────────┘
```

**Distribución:**
- Contenedor raíz: `flex h-dvh flex-col bg-background text-foreground md:flex-row`
- Main (chat): `flex-1 flex-col`
- Header: `flex items-center justify-between border-b px-4 py-3`
- MessageList: `flex-1 overflow-y-auto`
- Input bar: `border-t px-4 py-3`
- Sidebar: `md:w-[280px] bg-sidebar md:border-l`

---

## 🔷 FASE 5 — Capa de Aplicación (App Router)

### Paso 5.1 — `app/globals.css` 🆕 (reescribir)

**Estado actual:** CSS boilerplate de `create-next-app` con Geist fonts  
**Cambio:** Mantener `@import "tailwindcss"` y definir paleta de colores para nuestra interfaz:

```css
@import "tailwindcss";

@theme inline {
  --color-background: oklch(1 0 0);          /* white */
  --color-foreground: oklch(0 0 0);          /* black */
  --color-secondary: oklch(0.97 0 0);        /* light gray */
  --color-secondary-foreground: oklch(0.3 0 0);
  --color-muted-foreground: oklch(0.6 0 0);
  --color-border: oklch(0.9 0 0);
  --color-card: oklch(0.98 0 0);
}
```

**Importante:** Usar sintaxis compatible con Tailwind CSS v4.

---

### Paso 5.2 — `app/layout.tsx` 🆕 (reescribir)

**Estado actual:** Layout con Geist fonts, metadata "Create Next App"  
**Cambio:**
```tsx
export const metadata: Metadata = {
  title: 'Groq Chat',
  description: 'Chat with a Groq-hosted language model and track token usage in real time.',
}
```

---

### Paso 5.3 — `app/page.tsx` 🆕 (reescribir)

**Estado actual:** Página con logo de Next.js, enlaces a templates y documentación  
**Cambio:**
```tsx
import { ChatApp } from '@/components/chat/chat-app'

export default function Page() {
  return <ChatApp />
}
```

---

## 🔷 FASE 6 — Verificación y Pruebas

### Pruebas unitarias (por componente)

| # | Componente | Prueba |
|---|---|---|
| 1 | `types.ts` | Compila sin errores, exporta los tipos correctos |
| 2 | `message-bubble.tsx` | Renderiza burbujas diferenciadas user/assistant |
| 3 | `thinking-indicator.tsx` | Muestra "Thinking..." con dots animados |
| 4 | `error-banner.tsx` | Muestra mensaje y se puede cerrar |
| 5 | `chat-input.tsx` | Botón deshabilitado con input vacío, Enter dispara onSend |
| 6 | `message-list.tsx` | Auto-scroll al final, estado vacío visible |
| 7 | `stats-sidebar.tsx` | 4 cards visibles, valores en 0 inicialmente |
| 8 | `chat-app.tsx` | Todos los estados funcionan, fetch se dispara |

### Pruebas de integración

| # | Escenario | Pasos | Resultado esperado |
|---|---|---|---|
| 1 | **Carga inicial** | `npm run dev` → abrir navegador | Interfaz visible con sidebar en 0, input habilitado |
| 2 | **Envío de mensaje** | Escribir "Hola" → Enter | Mensaje user aparece → "Thinking..." → respuesta assistant |
| 3 | **Métricas** | Enviar varios mensajes | Tokens se acumulan, response time se actualiza |
| 4 | **Error API** | `export NEXT_PUBLIC_GROQ_API_KEY=invalida` → enviar mensaje | Banner de error visible con mensaje "Error de autenticación" |
| 5 | **Persistencia** | Enviar mensajes → recargar página | Mensajes anteriores siguen ahí |
| 6 | **Clear conversation** | Click "Clear conversation" | Todos los mensajes desaparecen, stats se reinician |
| 7 | **Reset statistics** | Click "Reset statistics" | Stats vuelven a 0 (mensajes se conservan) |
| 8 | **Disabled state** | Enviar mensaje → mientras carga | Input y botón deshabilitados |

### Comandos de verificación

```bash
# Verificar compilación
npm run build

# Verificar linting
npm run lint

# Arrancar servidor de desarrollo
npm run dev

# Probar llamada API manual (curl)
curl -X POST "https://api.groq.com/openai/v1/chat/completions" \
  -H "Authorization: Bearer $NEXT_PUBLIC_GROQ_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"Hola"}],"model":"qwen/qwen3.8-27b"}'
```

---

## 📊 Resumen de Archivos

### Archivos a CREAR (10 archivos)

| # | Archivo | Fase | Dependencias |
|---|---|---|---|
| 1 | `components/chat/types.ts` | 1.1 | Ninguna |
| 2 | `components/chat/message-bubble.tsx` | 2.1 | types.ts |
| 3 | `components/chat/thinking-indicator.tsx` | 2.2 | types.ts |
| 4 | `components/chat/error-banner.tsx` | 2.3 | Ninguna |
| 5 | `components/chat/chat-input.tsx` | 2.4 | Ninguna |
| 6 | `components/chat/stats-sidebar.tsx` | 2.5 | types.ts |
| 7 | `components/chat/message-list.tsx` | 3.1 | message-bubble, thinking-indicator, types |
| 8 | `components/chat/chat-app.tsx` | 4.1 | TODOS los anteriores |
| 9 | `app/page.tsx` | 5.3 | chat-app |
| 10 | `app/globals.css` | 5.1 | Ninguna |

### Archivos a MODIFICAR (3 archivos)

| # | Archivo | Fase | Cambio |
|---|---|---|---|
| 1 | `tsconfig.json` | 0.1 | Añadir `"referencia"` a exclude |
| 2 | `eslint.config.mjs` | 0.2 | Añadir `"referencia/**"` a globalIgnores |
| 3 | `app/layout.tsx` | 5.2 | Actualizar metadata (title, description) |

### Archivos a NO TOCAR

| Archivo | Razón |
|---|---|
| `requisitos.md` | Documento de requisitos |
| `chat-guide.md` | Guía del proyecto |
| `specs.md` | Especificaciones técnicas (ya creado) |
| `referencia/**` | Solo referencia visual, excluido del build |
| `.env` | API Key sensible |
| `package.json` | Dependencias ya instaladas |
| `next.config.ts` | Config ya funcional |
| `README.md` | Readme (opcional actualizar al final) |

### Orden de implementación

```
Fase 0 (Preparación)
  ├── 0.1 tsconfig.json (excluir referencia)
  ├── 0.2 eslint.config.mjs (excluir referencia)
  └── 0.3 Verificar .env

Fase 1 (Fundación)
  └── 1.1 components/chat/types.ts

Fase 2 (Componentes atómicos — cualquier orden)
  ├── 2.1 message-bubble.tsx
  ├── 2.2 thinking-indicator.tsx
  ├── 2.3 error-banner.tsx
  ├── 2.4 chat-input.tsx
  └── 2.5 stats-sidebar.tsx

Fase 3 (Composición)
  └── 3.1 message-list.tsx

Fase 4 (Orquestador)
  └── 4.1 chat-app.tsx

Fase 5 (App layer)
  ├── 5.1 globals.css
  ├── 5.2 layout.tsx
  └── 5.3 page.tsx

Fase 6 (Verificación)
  └── 6.1-6.8 Pruebas
```

---

## 🚀 Siguientes Pasos

Cuando estés listo para empezar:

1. ✅ Revisa este plan y confírma que te parece bien
2. ✅ Empezaremos con la **Fase 0** (preparar el entorno)
3. ✅ Iremos paso a paso, validando cada fase antes de pasar a la siguiente
4. ✅ Al final tendremos un proyecto funcional que cumple TODOS los requisitos

> **Nota:** La carpeta `referencia/` se queda intacta como evidencia/documentación. Si en algún momento necesitas consultar cómo se hizo algo en la referencia, lo haremos sin copiar código directamente.