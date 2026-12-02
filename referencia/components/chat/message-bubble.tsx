import { cn } from '@/lib/utils'
import { MODEL_NAME, type ChatMessage } from './types'

export function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user'

  return (
    <li className={cn('flex flex-col gap-1', isUser ? 'items-end' : 'items-start')}>
      {!isUser && (
        <span className="px-1 font-mono text-[11px] text-muted-foreground">{MODEL_NAME}</span>
      )}
      <div
        className={cn(
          'max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed md:max-w-[70%]',
          isUser
            ? 'rounded-br-sm bg-blue-600 text-white'
            : 'rounded-bl-sm bg-secondary text-secondary-foreground',
        )}
      >
        <span className="sr-only">{isUser ? 'You: ' : 'Assistant: '}</span>
        {message.content}
      </div>
    </li>
  )
}
