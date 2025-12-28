<template>
  <div class="page">
    <div class="page-title">
      <h2>智能助手</h2>
      <div class="desc">支持流式输出 · 会话管理 · Markdown 渲染</div>
    </div>

    <div class="panel">
      <div class="left glass">
        <ConversationList />
      </div>
      <div class="right glass">
        <ChatWindow />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import ConversationList from '@/components/chat/ConversationList.vue'
import ChatWindow from '@/components/chat/ChatWindow.vue'
import { useChatStore } from '@/stores/chat'

const chat = useChatStore()

onMounted(async () => {
  await chat.refreshConversations()
  if (chat.currentId) {
    await chat.refreshMessages()
  }
})
</script>

<style scoped>
.panel {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 14px;
  height: calc(100vh - 190px);
  min-height: 520px;
}

.left,
.right {
  overflow: hidden;
}

@media (max-width: 980px) {
  .panel {
    grid-template-columns: 1fr;
    height: auto;
  }
}
</style>
