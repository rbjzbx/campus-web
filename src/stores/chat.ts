import { defineStore } from 'pinia'
import dayjs from 'dayjs'
import * as ChatAPI from '@/api/modules/chat'
import type { ConversationVO, StreamChatRequest } from '@/api/types'
import { useAuthStore } from './auth'

export interface UiMessage {
  key: string
  id?: number
  role: 'user' | 'assistant' | 'system'
  content: string
  createTime?: string
}
function genKey() {
  return crypto.randomUUID()
}
export const useChatStore = defineStore('chat', {
  state: () => ({
    conversations: [] as ConversationVO[],
    currentId: 0,
    messages: [] as UiMessage[],
    sending: false,
    abortController: null as AbortController | null
  }),

  persist: {
    key: 'campus_chat',
    paths: ['currentId']
  },

  actions: {
    /* ---------- 会话 ---------- */
    async refreshConversations() {
      this.conversations = await ChatAPI.listConversations()
      if (!this.currentId && this.conversations.length) {
        this.currentId = this.conversations[0].id
      }
    },

    async selectConversation(id: number) {
      this.stopStreaming()
      this.currentId = id
      await this.refreshMessages()
    },

    async createNewConversation(title?: string) {
      this.stopStreaming()
      const conv = await ChatAPI.createConversation({
        title: title || '新会话',
        model: 'default'
      })
      await this.refreshConversations()
      this.currentId = conv.id
      this.messages = []
    },

    async refreshMessages() {
      if (!this.currentId) {
        this.messages = []
        return
      }
      const list = await ChatAPI.getMessages(this.currentId)
this.messages = list
  .slice()
  .reverse()
  .map(m => ({
    key: String(m.id ?? genKey()),   // ✅ 核心：稳定 key
    id: m.id,
    role: (m.role as any) || 'assistant',
    content: m.content || '',
    createTime: m.createTime,
    thinkingContent: m.thinkingContent,
    hasThinking: m.hasThinking
  }))

    },

    /* ---------- 关键：中断流 ---------- */
    stopStreaming() {
      if (this.abortController) {
        this.abortController.abort()
        this.abortController = null
      }
      this.sending = false
    },

    /* ---------- 发送消息（稳定版） ---------- */
    async sendMessage(
      content: string,
      options?: {
        enableThinking?: boolean
        enableWebSearch?: boolean
        modelName?: string
      }
    ) {
      if (!content.trim()) return
      if (this.sending) return   // ✅ 单通道保护

      const auth = useAuthStore()

      if (!this.currentId) {
        await this.createNewConversation(content.slice(0, 12))
      }

      const now = dayjs().format('YYYY-MM-DD HH:mm:ss')

      // 用户消息
this.messages.push({
  key: genKey(),          // ✅ 必须
  role: 'user',
  content,
  createTime: now
})

      // assistant 占位
const assistantMsg: UiMessage = {
  key: genKey(),
  role: 'assistant',
  content: '',
  createTime: now
}

      this.messages.push(assistantMsg)

      const req: StreamChatRequest = {
        content,
        conversationId: this.currentId,
        modelName: options?.modelName,
        enableThinking: options?.enableThinking,
        enableWebSearch: options?.enableWebSearch
      }

      this.sending = true
      this.abortController = new AbortController()

      try {
for await (const chunk of ChatAPI.streamChat(req, auth.token)) {
  let text = ''

  try {
    const obj = JSON.parse(chunk)
    if (typeof obj === 'string') {
      text = obj
    } else if (obj && typeof obj === 'object') {
      text = obj.content ?? obj.delta ?? obj.text ?? ''
    }
  } catch {
    text = chunk
  }

  if (text) {
    assistantMsg.content += text
    this.messages = [...this.messages]
  }
}



        await this.refreshConversations()
      } catch (err: any) {
        if (err?.name !== 'AbortError') {
          assistantMsg.content += '\n\n❌ 生成失败'
        }
      } finally {
        // ✅ 兜底，防止卡死
        this.sending = false
        this.abortController = null
      }
    },

    async archiveCurrent() {
      if (!this.currentId) return
      this.stopStreaming()
      await ChatAPI.archiveConversation(this.currentId)
      await this.refreshConversations()
    },

    async deleteCurrent() {
      if (!this.currentId) return
      this.stopStreaming()
      await ChatAPI.deleteConversation(this.currentId)
      this.currentId = 0
      await this.refreshConversations()
      await this.refreshMessages()
    }
  }
})
