'use client'

import { useEffect, useRef } from 'react'
import { MessageBubble } from './message-bubble'
import { ThinkingIndicator } from './thinking-indicator'
import type { ChatMessage } from './types'

interface MessageListProps {
  messages: ChatMessage[]
  isLoading: boolean
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
        <p className="text-lg font-medium text-foreground">Start a conversation</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Send a message to chat with the model. Token usage and response time will appear in the
          statistics panel.
        </p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6">
      <ol className="mx-auto flex max-w-3xl flex-col gap-5" aria-label="Conversation">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isLoading && <ThinkingIndicator />}
      </ol>
      <div ref={bottomRef} />
    </div>
  )
}
