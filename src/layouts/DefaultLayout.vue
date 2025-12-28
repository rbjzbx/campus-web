<template>
  <div class="shell">
    <aside class="sidebar glass" :class="{ collapsed: app.sidebarCollapsed }">
      <AppLogo :collapsed="app.sidebarCollapsed" />

      <SidebarMenu />

      <div class="sidebar-footer">
        <el-button
          round
          plain
          size="small"
          style="width: 100%"
          @click="app.toggleSidebar()"
        >
          {{ app.sidebarCollapsed ? '展开菜单' : '收起菜单' }}
        </el-button>
      </div>
    </aside>

    <main class="main">
      <header class="topbar glass">
        <TopBar />
      </header>

      <section class="content glass">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import AppLogo from '@/components/AppLogo.vue'
import SidebarMenu from '@/components/SidebarMenu.vue'
import TopBar from '@/components/TopBar.vue'
import { useAppStore } from '@/stores/app'

const app = useAppStore()
</script>

<style scoped>
.shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 14px;
  padding: 14px;
}

.sidebar {
  padding: 14px;
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 28px);
}

.sidebar.collapsed {
  width: 96px;
}

.main {
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 14px;
  min-width: 0;
}

.topbar {
  padding: 10px 12px;
  display: flex;
  align-items: center;
}

.content {
  min-height: 0;
  overflow: hidden;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.16s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.sidebar-footer {
  margin-top: auto;
}

@media (max-width: 980px) {
  .shell {
    grid-template-columns: 1fr;
  }
  .sidebar {
    display: none;
  }
}
</style>
