import { http } from '../http'
import type { Notice, SysConfigDTO, UserAdminItem } from '../types'

export async function adminNoticeList(params?: { type?: string }) {
  return http.get<Notice[]>('/admin/notice/list', { params })
}

export async function adminNoticeSave(body: { id?: number; type: string; title: string; content: string }) {
  return http.post<number>('/admin/notice/save', body)
}

export async function adminNoticeDelete(id: number) {
  return http.delete<void>(`/admin/notice/${id}`)
}

export async function adminUserList(params?: { keyword?: string }) {
  return http.get<UserAdminItem[]>('/admin/user/list', { params })
}

export async function adminResetPwd(body: { userId: number; newPwd: string }) {
  return http.post<void>('/admin/user/reset-pwd', body)
}

export async function adminSetConfig(body: SysConfigDTO) {
  return http.post<void>('/admin/sys/config/set', body)
}

export async function adminOpLogList(params?: { page?: number; size?: number }) {
  return http.get<any[]>('/admin/sys/oplog/list', { params })
}
