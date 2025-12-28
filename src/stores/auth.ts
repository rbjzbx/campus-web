import { defineStore } from 'pinia'
import * as AuthAPI from '@/api/modules/auth'
import * as ProfileAPI from '@/api/modules/profile'
import type { PhoneDTO, UserProfileVO } from '@/api/types'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: '' as string,
    user: null as UserProfileVO | null
  }),
  getters: {
    isAdmin: (s) => {
      const role = s.user?.role?.toLowerCase() || ''
      return role === 'admin' || role === 'administrator'
    }
  },
  persist: {
    key: 'campus_auth',
    paths: ['token', 'user']
  },
  actions: {
    async loginByPassword(userNo: string, password: string) {
      const res = await AuthAPI.passwordLogin({ userNo, password })
      this.token = res.token
      await this.fetchMe()
    },
    async sendSms(dto:PhoneDTO) {
      await AuthAPI.smsSend({  dto })
    },
    async loginBySms(userNo: string, verifyCode: string) {
      const res = await AuthAPI.smsLogin({ userNo, verifyCode })
      this.token = res.token
      await this.fetchMe()
    },
    async fetchMe() {
      const me = await ProfileAPI.getMe()
      this.user = me
    },
    async logout() {
      try {
        await AuthAPI.logout()
      } finally {
        this.logoutLocal()
      }
    },
    logoutLocal() {
      this.token = ''
      this.user = null
    }
  }
})
