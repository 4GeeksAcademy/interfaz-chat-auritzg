'use client'

import { useEffect, useState } from 'react'
import { ChatInput } from './chat-input'
import { ErrorBanner } from './error-banner'
import { MessageList } from './message-list'
import { StatsSidebar } from './stats-sidebar'
import { INITIAL_STATS, MODEL_NAME, type ChatMessage, type SessionStats } from './types'

// Placeholder: replace with your Groq API key (ideally move it to a server route + env var).
const GROQ_API_KEY = 'API_KEY'

export function ChatApp() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [stats, setStats] = useState<SessionStats>(INITIAL_STATS)

  useEffect(() => {
    // TODO: load history from localStorage
  }, [])

  useEffect(() => {
    // TODO: save history to localStorage
  }, [messages])

  const handleSend = async () => {
    const content = input.trim()
    if (!content || isLoading) return

    const userMessage: ChatMessage = { id: crypto.randomUUID(), role: 'user', content }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setError(null)
    setIsLoading(true)

    // TODO: calculate response time
    // TODO: fetch call to Groq API (model: MODEL_NAME, key: GROQ_API_KEY)
    // TODO: accumulate tokens after each response
    void MODEL_NAME
    void GROQ_API_KEY

    setIsLoading(false)
  }

  const handleClearConversation = () => {
    setMessages([])
    setError(null)
  }

  const handleResetStats = () => setStats(INITIAL_STATS)

  return (
    <div className="flex h-dvh flex-col bg-background text-foreground md:flex-row">
      <main className="flex min-h-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <h1 className="text-sm font-semibold">Groq Chat</h1>
            <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
              {MODEL_NAME}
            </span>
          </div>
          <button
            type="button"
            onClick={handleClearConversation}
            disabled={messages.length === 0}
            className="text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline disabled:pointer-events-none disabled:opacity-40"
          >
            Clear conversation
          </button>
        </header>

        {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

        <MessageList messages={messages} isLoading={isLoading} />

        <ChatInput value={input} onChange={setInput} onSend={handleSend} disabled={isLoading} />
      </main>

      <StatsSidebar stats={stats} onReset={handleResetStats} />
    </div>
  )
}
