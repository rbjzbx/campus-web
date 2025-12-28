<template>
  <el-menu
    class="menu"
    :default-active="route.path"
    router
    :collapse="app.sidebarCollapsed"
    :collapse-transition="false"
  >
    <el-menu-item index="/assistant">
      <el-icon><ChatLineRound /></el-icon>
      <span>智能助手</span>
    </el-menu-item>

    <el-menu-item index="/dashboard">
      <el-icon><HomeFilled /></el-icon>
      <span>概览</span>
    </el-menu-item>

    <el-menu-item index="/notices">
      <el-icon><Bell /></el-icon>
      <span>公告通知</span>
    </el-menu-item>

    <el-menu-item index="/repairs">
      <el-icon><Tools /></el-icon>
      <span>报修服务</span>
    </el-menu-item>

    <el-menu-item index="/grades">
      <el-icon><DataLine /></el-icon>
      <span>成绩查询</span>
    </el-menu-item>

    <el-menu-item index="/timetable">
      <el-icon><Calendar /></el-icon>
      <span>课程表</span>
    </el-menu-item>

    <el-menu-item index="/card">
      <el-icon><CreditCard /></el-icon>
      <span>校园卡</span>
    </el-menu-item>

    <el-menu-item index="/rag">
      <el-icon><Search /></el-icon>
      <span>RAG 问答</span>
    </el-menu-item>

    <el-menu-item index="/profile">
      <el-icon><User /></el-icon>
      <span>个人中心</span>
    </el-menu-item>

    <el-sub-menu v-if="auth.isAdmin" index="/admin">
      <template #title>
        <el-icon><Setting /></el-icon>
        <span>管理后台</span>
      </template>
      <el-menu-item index="/admin/notices">公告管理</el-menu-item>
      <el-menu-item index="/admin/users">用户管理</el-menu-item>
      <el-menu-item index="/admin/system">系统配置</el-menu-item>
    </el-sub-menu>
  </el-menu>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'
import {
  ChatLineRound,
  HomeFilled,
  Bell,
  Tools,
  DataLine,
  Calendar,
  CreditCard,
  Search,
  User,
  Setting
} from '@element-plus/icons-vue'

const route = useRoute()
const app = useAppStore()
const auth = useAuthStore()
</script>

<style scoped>
.menu {
  background: transparent;
  border-right: 0;
}

:deep(.el-menu-item),
:deep(.el-sub-menu__title) {
  border-radius: 12px;
  margin: 4px 0;
}

:deep(.el-menu-item.is-active) {
  background: rgba(255, 255, 255, 0.10);
}
</style>
