// 统一响应结构
export interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

export interface TokenVO {
  token: string
}
export interface PhoneDTO {
  phone: string
}
export interface UserProfileVO {
  id: number
  user_no: string
  nickname: string
  avatar: string
  college: string
  dept: string
  phone: string
  role: string
  status: number
}

export interface Notice {
  id: number
  type: string
  title: string
  content: string
  created_at: string
}

export interface Repair {
  id: number
  user_id?: number
  type: string
  dorm: string
  desc_text: string
  image_url?: string
  status: string
  created_at?: string
}

export interface RepairProgressItem {
  time: string
  status: string
  remark?: string
}

export interface GradeItem {
  course: string
  credit: number
  score: number
}

export interface GradeListVO {
  term: string
  gpa: number
  items: GradeItem[]
}

export interface CardVO {
  balance: number
  lost: number
}

export interface CardTxn {
  type: string
  amount: number
  time: string
}

export type ChatRole = 'user' | 'assistant' | 'system'

export interface ConversationVO {
  id: number
  title: string
  modelName: string
  status: number
  lastMessageId: number
  lastMessagePreview: string
  lastActivityTime: string
  createTime: string
  updateTime: string
}

export interface Conversation {
  id: number
  title: string
  userId: number
  modelName: string
  messageCount: number
  tokenCount: number
  status: number
  lastMessageId: number
  lastMessagePreview: string
  lastActivityTime: string
  createTime: string
  updateTime: string
  deleted: number
}

export interface ChatMessageVO {
  id: number
  conversationId: number
  content: string
  modelName: string
  role: ChatRole | string
  status: number
  hasThinking: number
  thinkingContent: string
  hasWebSearch: number
  createTime: string
  updateTime: string
}

export interface StreamChatRequest {
  content: string
  conversationId: number
  modelName?: string
  enableThinking?: boolean
  enableWebSearch?: boolean
}

export interface RagQueryDTO {
  question: string
  topK?: number
}

export interface RagQueryResult {
  answer: string
  sources?: Array<{ id?: number; title?: string; score?: number; snippet?: string }>
}

export interface SysConfigDTO {
  key: string
  value: string
}

export interface UserAdminItem {
  id: number
  user_no: string
  nickname: string
  role: string
  status: number
}
