import { defineStore } from 'pinia'

export type ThemeMode = 'dark' | 'light'

export const useAppStore = defineStore('app', {
  state: () => ({
    theme: 'dark' as ThemeMode,
    sidebarCollapsed: false
  }),
  persist: {
    key: 'campus_app',
    paths: ['theme', 'sidebarCollapsed']
  },
  actions: {
    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark'
      this.applyThemeToDom()
    },
    applyThemeToDom() {
      const html = document.documentElement
      html.classList.toggle('dark', this.theme === 'dark')
    },
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    }
  }
})
