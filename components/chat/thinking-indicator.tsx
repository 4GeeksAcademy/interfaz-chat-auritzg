'use client'

import { MODEL_NAME } from './types'

export function ThinkingIndicator() {
  return (
    <li
      className="flex flex-col items-start gap-1"
      role="status"
      aria-live="polite"
    >
      <span className="px-1 font-mono text-[11px] text-muted-foreground/60">
        {MODEL_NAME}
      </span>
      <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm bg-secondary px-4 py-3 text-sm text-muted-foreground">
        <span>Thinking</span>
        <span className="flex items-center gap-1" aria-hidden="true">
          <span className="inline-block w-[6px] h-[6px] animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: '0ms' }} />
          <span className="inline-block w-[6px] h-[6px] animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: '200ms' }} />
          <span className="inline-block w-[6px] h-[6px] animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: '400ms' }} />
        </span>
      </div>
    </li>
  )
}