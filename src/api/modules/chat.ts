import { http } from '../http'
import type { ConversationVO, Conversation, ChatMessageVO, StreamChatRequest } from '../types'

export async function listConversations() {
  return http.get<ConversationVO[], ConversationVO[]>('/ai')
}

export async function createConversation(body?: { title?: string; model?: string }) {
  return http.post<Conversation, Conversation>('/ai', body ?? {})
}

export async function getConversationDetail(conversationId: number) {
  return http.get<Conversation>(`/ai/${conversationId}`)
}

export async function deleteConversation(conversationId: number) {
  return http.delete<string>(`/ai/${conversationId}`)
}

export async function archiveConversation(conversationId: number) {
  return http.post<string>(`/ai/${conversationId}/archive`)
}
export async function getMessages(conversationId: number) {
  return http.get<ChatMessageVO[], ChatMessageVO[]>(
    `/ai/conversation/${conversationId}`
  )
}

export async function getRecentMessages(conversationId: number, limit = 20) {
  return http.get<ChatMessageVO[]>(`/ai/conversation/${conversationId}/recent`, {
    params: { limit }
  })
}

// 流式对话：这里用 fetch + ReadableStream 解析 SSE（data: 行）
export async function* streamChat(req: StreamChatRequest, token?: string): AsyncGenerator<string> {
  const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
  const url = `${baseURL}/ai/chat/stream`

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'text/event-stream'
  }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(req)
  })

  if (!res.ok || !res.body) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `HTTP ${res.status}`)
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder('utf-8')

  let buffer = ''
  while (true) {
    const { value, done } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })

    // SSE 以 \n\n 分隔事件
    const parts = buffer.split(/\n\n/)
    buffer = parts.pop() ?? ''

    for (const part of parts) {
      const lines = part.split(/\n/)
      for (const line of lines) {
        const trimmed = line.trim()
        if (!trimmed) continue
        if (trimmed.startsWith('data:')) {
          const data = trimmed.slice(5).trim()
          if (data === '[DONE]') return
          yield data
        }
      }
    }
  }
}
export async function* streamBailianAgent(
  message: string,
  token?: string
): AsyncGenerator<string> {
  const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
  const url = `${baseURL}/bailian/agent/stream?message=${encodeURIComponent(message)}`

  const headers: Record<string, string> = {
    Accept: 'text/event-stream'
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const res = await fetch(url, {
    method: 'POST',
    headers
  })

  if (!res.ok || !res.body) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `HTTP ${res.status}`)
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder('utf-8')

  while (true) {
    const { value, done } = await reader.read()
    if (done) break

    // ⚠️ 关键点：直接解码，直接 yield
    const chunk = decoder.decode(value, { stream: true })
    if (chunk) {
      yield chunk
    }
  }
}


