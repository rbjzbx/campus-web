<template>
  <div class="top">
    <div class="left">
      <div class="title">{{ currentTitle }}</div>
      <div class="hint">一站式校园服务 · 更快更准更智能</div>
    </div>

    <div class="right">
      <el-tooltip content="切换明暗" placement="bottom">
        <el-button circle plain @click="app.toggleTheme()">
          <el-icon><Moon v-if="app.theme === 'dark'" /><Sunny v-else /></el-icon>
        </el-button>
      </el-tooltip>

      <el-dropdown>
        <span class="user">
          <el-avatar :size="32" :src="auth.user?.avatar" />
          <span class="name">{{ auth.user?.nickname || auth.user?.user_no || '用户' }}</span>
          <el-icon><ArrowDown /></el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="go('/profile')">个人中心</el-dropdown-item>
            <el-dropdown-item divided @click="handleLogout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAppStore } from '@/stores/app'
import { Moon, Sunny, ArrowDown } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()
const app = useAppStore()

const currentTitle = computed(() => (route.meta.title as string) || '校园智能助手')

function go(path: string) {
  router.push(path)
}

async function handleLogout() {
  await auth.logout()
  router.replace('/login')
}
</script>

<style scoped>
.top {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.left {
  min-width: 0;
}

.title {
  font-weight: 800;
  letter-spacing: 0.2px;
}

.hint {
  font-size: 12px;
  opacity: 0.75;
}

.right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 6px 10px;
  border-radius: 14px;
}

.user:hover {
  background: rgba(255, 255, 255, 0.08);
}

.name {
  font-size: 13px;
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
