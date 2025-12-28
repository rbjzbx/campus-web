import axios, { AxiosError } from 'axios'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import type { ApiResponse } from './types'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

export const http = axios.create({
  baseURL,
  timeout: 20_000
})

http.interceptors.request.use((config) => {
  const auth = useAuthStore()
  if (auth.token) {
    config.headers = config.headers ?? {}
    config.headers['Authorization'] = `Bearer ${auth.token}`
  }
  if (auth.user?.id) {
    config.headers = config.headers ?? {}
    config.headers['X-UID'] = String(auth.user.id)
  }
  return config
})

http.interceptors.response.use(
  (resp) => {
    const data = resp.data as ApiResponse<unknown>
    if (data && typeof data === 'object' && 'code' in data) {
      if ((data as any).code !== 0) {
        ElMessage.error((data as any).message || '请求失败')
        return Promise.reject(data)
      }
      return (data as any).data
    }
    return resp.data
  },
  (err: AxiosError) => {
    const msg =
      (err.response?.data as any)?.message ||
      err.message ||
      '网络错误，请稍后重试'
    ElMessage.error(msg)
    return Promise.reject(err)
  }
)
