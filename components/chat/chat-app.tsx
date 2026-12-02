'use client'

import { useEffect, useState } from 'react'
import { ChatInput } from './chat-input'
import { ErrorBanner } from './error-banner'
import { MessageList } from './message-list'
import { StatsSidebar } from './stats-sidebar'
import {
  GROQ_API_URL,
  INITIAL_STATS,
  MODEL_NAME,
  type ChatMessage,
  type SessionStats,
} from './types'

const LS_KEY = 'chat-messages'

export function ChatApp() {
  /* ── Start with empty messages on both SSR and client ── */
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [stats, setStats] = useState<SessionStats>(INITIAL_STATS)

  /* ── Load history from localStorage on mount ── */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as ChatMessage[]
        if (Array.isArray(parsed)) {
          setMessages(parsed)
        }
      }
    } catch {
      // Ignore corrupt localStorage
    }
  }, [])

  /* ── Persist messages to localStorage (skip initial empty to avoid race) ── */
  useEffect(() => {
    if (messages.length === 0) return
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(messages))
    } catch {
      // Ignore storage failures
    }
  }, [messages])

  /* ── Handle sending a message ── */
  const handleSend = async () => {
    const content = input.trim()
    if (!content || isLoading) return

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setError(null)
    setIsLoading(true)

    const startTime = Date.now()

    try {
      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_GROQ_API_KEY ?? ''}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: MODEL_NAME,
          messages: [...messages, userMessage].map(({ role, content }) => ({
            role,
            content,
          })),
        }),
      })

      if (!response.ok) {
        const status = response.status
        if (status === 401) {
          throw new Error(
            'Error de autenticación. Verifica que tu API Key de Groq sea correcta.'
          )
        }
        if (status === 429) {
          throw new Error(
            'Demasiadas solicitudes. Espera un momento antes de enviar otro mensaje.'
          )
        }
        if (status >= 500) {
          throw new Error(
            'El servidor de Groq está teniendo problemas. Intenta de nuevo más tarde.'
          )
        }
        // Try to extract a message from the response body
        let detail = 'Error desconocido al comunicarse con la API.'
        try {
          const errBody = await response.json() as { error?: { message?: string } }
          if (errBody.error?.message) {
            detail = errBody.error.message
          }
        } catch {
          // fallback to default message
        }
        throw new Error(detail)
      }

      const data = await response.json() as {
        choices: { message: { role: string; content: string } }[]
        usage: {
          prompt_tokens: number
          completion_tokens: number
          total_tokens: number
        }
      }

      const assistantContent =
        data.choices?.[0]?.message?.content ?? 'No response content.'

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: assistantContent,
      }

      // Accumulate stats
      const elapsed = (Date.now() - startTime) / 1000
      const usage = data.usage ?? {
        prompt_tokens: 0,
        completion_tokens: 0,
        total_tokens: 0,
      }

      setStats((prev) => ({
        promptTokens: prev.promptTokens + (usage.prompt_tokens ?? 0),
        completionTokens: prev.completionTokens + (usage.completion_tokens ?? 0),
        totalTokens: prev.totalTokens + (usage.total_tokens ?? 0),
        responseTimeSeconds:
          prev.responseTimeSeconds + elapsed,
      }))

      setMessages((prev) => [...prev, assistantMessage])
    } catch (err: unknown) {
      if (err instanceof TypeError && err.message?.includes('fetch')) {
        setError(
          'No se pudo conectar con la API. Verifica tu conexión a internet.'
        )
      } else {
        setError(err instanceof Error ? err.message : 'Error desconocido.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  /* ── Clear conversation ── */
  const handleClearConversation = () => {
    setMessages([])
    setError(null)
    setStats(INITIAL_STATS)
    try {
      localStorage.removeItem(LS_KEY)
    } catch {
      // Ignore
    }
  }

  /* ── Reset statistics ── */
  const handleResetStats = () => setStats(INITIAL_STATS)

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground md:flex-row">
      <main className="flex min-w-0 flex-1 flex-col">
        {/* ── Header ── */}
        <header className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <span
              className="inline-block w-2 h-2 rounded-full bg-green-500"
              aria-hidden="true"
            />
            <h1 className="text-sm font-semibold">Groq Chat</h1>
            <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
              {MODEL_NAME}
            </span>
          </div>
          <button
            type="button"
            onClick={handleClearConversation}
            disabled={messages.length === 0}
            className="text-xs text-muted-foreground transition-colors hover:text-foreground hover:underline disabled:pointer-events-none disabled:opacity-40"
          >
            Clear conversation
          </button>
        </header>

        {/* ── Error banner ── */}
        {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

        {/* ── Message list ── */}
        <MessageList messages={messages} isLoading={isLoading} />

        {/* ── Input ── */}
        <ChatInput
          value={input}
          onChange={setInput}
          onSend={handleSend}
          disabled={isLoading}
        />
      </main>

      {/* ── Stats sidebar ── */}
      <StatsSidebar stats={stats} onReset={handleResetStats} />
    </div>
  )
}