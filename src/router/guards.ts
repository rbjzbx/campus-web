import type { Router } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

export function setupGuards(router: Router) {
  router.beforeEach(async (to) => {
    const auth = useAuthStore()

    if (typeof to.meta.title === 'string') {
      document.title = `${to.meta.title} · 校园智能助手`
    }

    if (to.meta.public) return true

    if (!auth.token) {
      return {
        path: '/login',
        query: { redirect: to.fullPath }
      }
    }

    // 如果用户信息尚未加载，尝试拉取一次
    if (!auth.user) {
      try {
        await auth.fetchMe()
      } catch {
        // token 可能失效
        auth.logoutLocal()
        return {
          path: '/login',
          query: { redirect: to.fullPath }
        }
      }
    }

    if (to.meta.requiresAdmin && !auth.isAdmin) {
      return { path: '/assistant' }
    }

    return true
  })
}
