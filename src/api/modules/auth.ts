import { http } from '../http'
import type { PhoneDTO, TokenVO } from '../types'

export interface PasswordLoginDTO {
  userNo: string
  password: string
}

export async function passwordLogin(dto: PasswordLoginDTO) {
  return http.post<TokenVO>('/auth/password/login', dto)
}

export async function smsSend(params: { dto:PhoneDTO }) {
  return http.post<void>('/auth/sms/send', null, { params })
}

export async function smsLogin(params: { userNo: string; verifyCode: string }) {
  return http.post<TokenVO>('/auth/sms/login', null, { params })
}

export async function logout() {
  return http.post<void>('/auth/logout')
}

export async function bindPhone(body: { phone: string; verifyCode: string }) {
  return http.post<void>('/auth/bind/phone', body)
}

export async function uploadFile(file: File) {
  const form = new FormData()
  form.append('file', file)
  return http.post<string>('/auth/upload/file', form, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export async function oauthLogin(params: { provider: string; openId: string }) {
  return http.post<TokenVO>('/oauth/login', null, { params })
}

export async function oauthUnbind(params: { provider: string }) {
  return http.post<void>('/oauth/unbind', null, { params })
}

export async function oauthBind(params: { provider: string; openId: string }) {
  return http.post<void>('/oauth/bind', null, { params })
}
