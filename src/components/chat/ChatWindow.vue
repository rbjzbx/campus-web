<!-- Chat.vue -->
<template>
  <div class="chat">
    <el-scrollbar ref="scrollbar" class="messages">
      <div class="pad">
        <!-- 空状态在最上面 -->
        <div v-if="!chat.messages.length" class="empty">
          <div class="headline">你好，我是校园智能助手 👋</div>
          <div class="desc">
            你可以问我：课表 / 成绩 / 报修 / 校园卡 / 公告，也可以直接聊天。
          </div>
          <div class="chips">
            <el-tag class="chip" @click="quick('查询本学期成绩')">
              查询本学期成绩
            </el-tag>
            <el-tag class="chip" @click="quick('帮我生成一段报修描述：空调不制冷')">
              生成报修描述
            </el-tag>
            <el-tag class="chip" @click="quick('我的校园卡还有多少钱？')">
              查校园卡余额
            </el-tag>
          </div>
        </div>
        
        <!-- 消息按照自然顺序显示 -->
<MessageBubble
  v-for="m in chat.messages"
  :key="m.key"
  :role="m.role"
  :content="m.content"
/>

      </div>
    </el-scrollbar>

    <div class="input">
      <ChatInput />
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { useChatStore } from '@/stores/chat'
import MessageBubble from './MessageBubble.vue'
import ChatInput from './ChatInput.vue'

/* ---------- 1. 数据 ---------- */
const chat = useChatStore()

/* ---------- 2. 滚动 ---------- */
const scrollbar = ref<any>()

// 增强的滚动到底部函数
function scrollToBottom(force = false) {
  nextTick(() => {
    const wrap = scrollbar.value?.wrapRef as HTMLElement | undefined
    if (!wrap) return
    
    // 如果强制滚动或者用户已经接近底部
    if (force || isNearBottom(wrap)) {
      wrap.scrollTop = wrap.scrollHeight
    }
  })
}

// 判断用户是否在底部附近
function isNearBottom(element: HTMLElement, threshold = 100) {
  return element.scrollHeight - element.scrollTop - element.clientHeight < threshold
}

// 监听消息变化
watch(
  () => chat.messages.map(m => m.content),
  () => scrollToBottom(),
  { deep: true, immediate: true }
)


/* ---------- 3. 快捷提问 ---------- */
async function quick(text: string) {
  await chat.sendMessage(text, { enableThinking: true })
}
</script>

<style scoped>
.chat {
  height: 100%;
  display: grid;
  grid-template-rows: 1fr auto;
  min-height: 0;
}
.messages { 
  min-height: 0;
  overflow: auto;
}
.pad { 
  padding: 14px 14px 6px 14px;
  min-height: 100%;
  display: flex;
  flex-direction: column;
}
.empty {
  padding: 14px;
  border: 1px dashed rgba(255, 255, 255, 0.18);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.04);
  margin-bottom: 20px; /* 空状态和消息之间的间距 */
}
.headline {
  font-weight: 900;
  margin-bottom: 6px;
}
.desc {
  opacity: 0.78;
  font-size: 13px;
  margin-bottom: 12px;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.chip { cursor: pointer; user-select: none; }
</style>