import { http } from '../http'
import type { Notice } from '../types'

export async function listNotices(params?: { type?: string }) {
  return http.get<Notice[]>('/svc/notice/list', { params })
}
