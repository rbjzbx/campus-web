<template>
  <div class="box">
    <div class="toolbar">
      <el-select v-model="modelName" size="small" style="width: 160px" placeholder="模型">
        <el-option label="默认" value="" />
        <el-option label="gpt" value="gpt" />
        <el-option label="qwen" value="qwen" />
      </el-select>

      <el-switch v-model="enableThinking" size="small" active-text="思考" />
      <el-switch v-model="enableWebSearch" size="small" active-text="联网" />

      <div class="spacer" />

      <el-button type="primary" :loading="chat.sending" @click="handleSend">发送</el-button>
    </div>

    <el-input
      v-model="text"
      type="textarea"
      :autosize="{ minRows: 2, maxRows: 6 }"
      placeholder="输入你的问题：例如‘查询本学期成绩’、‘帮我写一份报修描述’…"
      @keydown.enter.exact.prevent="handleSend"
      @keydown.enter.shift.exact.stop
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useChatStore } from '@/stores/chat'

const chat = useChatStore()

const text = ref('')
const enableThinking = ref(true)
const enableWebSearch = ref(false)
const modelName = ref('')

async function handleSend() {
  if (!text.value.trim()) {
    ElMessage.warning('请输入内容')
    return
  }
  const msg = text.value
  text.value = ''
  await chat.sendMessage(msg, {
    enableThinking: enableThinking.value,
    enableWebSearch: enableWebSearch.value,
    modelName: modelName.value || undefined
  })
}
</script>

<style scoped>
.box {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 10px;
}

.spacer {
  flex: 1;
}
</style>
