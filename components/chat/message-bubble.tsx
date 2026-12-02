'use client'

import type { ChatMessage } from './types'
import { MODEL_NAME } from './types'

interface MessageBubbleProps {
  message: ChatMessage
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <li
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
      aria-label={isUser ? 'You' : 'Assistant'}
    >
      <div
        className={`flex flex-col max-w-[85%] md:max-w-[70%] ${
          isUser
            ? 'items-end bg-blue-600 text-white rounded-2xl rounded-br-sm'
            : 'items-start bg-secondary text-secondary-foreground rounded-2xl rounded-bl-sm'
        }`}
      >
        {!isUser && (
          <span className="font-mono text-[11px] text-muted-foreground/60 leading-tight">
            {MODEL_NAME}
          </span>
        )}
        <span className="sr-only">{isUser ? 'You: ' : 'Assistant: '}</span>
        <span className="whitespace-pre-wrap break-words">{message.content}</span>
      </div>
    </li>
  )
}