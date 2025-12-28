<template>
  <div class="conv">
    <div class="head">
      <div class="label">会话</div>
      <el-button size="small" round @click="chat.createNewConversation()">新建</el-button>
    </div>

    <el-scrollbar class="list">
      <div
        v-for="c in chat.conversations"
        :key="c.id"
        class="item"
        :class="{ active: c.id === chat.currentId }"
        @click="chat.selectConversation(c.id)"
      >
        <div class="title">{{ c.title || '未命名会话' }}</div>
        <div class="meta">
          <span class="preview">{{ c.lastMessagePreview || '—' }}</span>
          <span class="time">{{ formatTime(c.lastActivityTime) }}</span>
        </div>
      </div>
      <div v-if="!chat.conversations.length" class="empty">
        暂无会话，点击“新建”开始吧
      </div>
    </el-scrollbar>

    <div class="foot">
      <el-button size="small" plain @click="chat.archiveCurrent()" :disabled="!chat.currentId">归档</el-button>
      <el-button size="small" plain type="danger" @click="chat.deleteCurrent()" :disabled="!chat.currentId">删除</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import { useChatStore } from '@/stores/chat'

const chat = useChatStore()

function formatTime(t: string) {
  if (!t) return ''
  const d = dayjs(t)
  if (!d.isValid()) return ''
  return d.format('MM-DD HH:mm')
}
</script>

<style scoped>
.conv {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.10);
}

.label {
  font-weight: 800;
}

.list {
  flex: 1;
  min-height: 0;
  padding: 10px;
}

.item {
  padding: 10px 10px;
  border-radius: 14px;
  cursor: pointer;
  border: 1px solid transparent;
}

.item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.item.active {
  background: rgba(79, 70, 229, 0.18);
  border-color: rgba(79, 70, 229, 0.25);
}

.title {
  font-weight: 700;
  font-size: 13px;
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
  opacity: 0.78;
}

.preview {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 160px;
}

.empty {
  opacity: 0.75;
  font-size: 12px;
  padding: 14px;
}

.foot {
  display: flex;
  gap: 8px;
  padding: 10px 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.10);
}
</style>
