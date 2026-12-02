export type ChatRole = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: ChatRole
  content: string
}

export interface SessionStats {
  promptTokens: number
  completionTokens: number
  responseTimeSeconds: number
}

export const MODEL_NAME = 'qwen/qwen3.8-27b'

export const INITIAL_STATS: SessionStats = {
  promptTokens: 0,
  completionTokens: 0,
  responseTimeSeconds: 0,
}
