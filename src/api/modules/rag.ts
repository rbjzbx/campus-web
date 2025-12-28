import { http } from '../http'
import type { RagQueryDTO, RagQueryResult } from '../types'

export async function ragQuery(dto: RagQueryDTO) {
  return http.post<RagQueryResult>('/rag/query', dto)
}

export async function listRagDocs() {
  return http.get<any[]>('/rag/doc/list')
}

export async function createRagDoc(body: { title: string; content: string }) {
  return http.post<number>('/rag/doc/create', body)
}

export async function adminListRagDocs() {
  return http.get<any[]>('/admin/rag/docs')
}

export async function adminDeleteRagDoc(id: number) {
  return http.delete<void>(`/admin/rag/doc/${id}`)
}
