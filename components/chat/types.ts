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

/** Modelo gratuito disponible en Groq */
export const MODEL_NAME = 'qwen/qwen3.8-27b'

export const INITIAL_STATS: SessionStats = {
  promptTokens: 0,
  completionTokens: 0,
  totalTokens: 0,
  responseTimeSeconds: 0,
}

export const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'