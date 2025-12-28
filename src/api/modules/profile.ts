import { http } from '../http'
import type { UserProfileVO } from '../types'

export async function getMe() {
  return http.get<UserProfileVO>('/profile/me')
}

export async function updateProfile(params: {
  nickname?: string
  avatar?: string
  college?: string
  dept?: string
}) {
  // 文档里是 query 参数
  return http.post<void>('/profile/update', null, { params })
}
