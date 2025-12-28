<template>
  <div class="page">
    <div class="page-title">
      <h2>RAG 问答</h2>
      <div class="desc">检索增强生成：先检索，再回答（流式响应）</div>
    </div>

    <div class="glass box">
      <div class="row">
        <el-input
          v-model="question"
          placeholder="输入你的问题…例如：今年的税收政策有什么变化？"
          :disabled="loading"
          @keyup.enter="ask"
        />
        <el-button
          type="primary"
          round
          :loading="loading"
          @click="ask"
          :disabled="!question.trim()"
        >
          {{ loading ? '生成中...' : '提问' }}
        </el-button>
        <el-button
          v-if="isStreaming"
          type="danger"
          round
          @click="cancelStream"
        >
          停止生成
        </el-button>
      </div>

      <div v-if="isStreaming" class="streaming-status">
        <el-icon class="is-loading">
          <Loading />
        </el-icon>
        <span>正在生成回答...</span>
      </div>

      <div v-if="resultContent" class="result">
        <div class="label">回答</div>
        <div class="answer">{{ resultContent }}</div>
      </div>

      <div v-if="!question && !resultContent" class="placeholder">
        <div class="example-questions">
          <div class="example-title">示例问题：</div>
          <div class="example-list">
            <div
              v-for="(example, index) in exampleQuestions"
              :key="index"
              class="example-item"
              @click="question = example; ask()"
            >
              {{ example }}
            </div>
          </div>
        </div>
      </div>

      <div v-if="errorMessage" class="error-message">
        <el-alert
          :title="errorMessage"
          type="error"
          show-icon
          closable
          @close="errorMessage = ''"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Loading } from '@element-plus/icons-vue'
import { streamBailianAgent } from '@/api/modules/chat'

// ===== 状态 =====
const question = ref('')
const loading = ref(false)
const isStreaming = ref(false)
const resultContent = ref('')
const errorMessage = ref('')

// UI 级“停止”标记
let stopped = false

// 示例问题
const exampleQuestions = [
  '今年的税收政策有什么变化？',
  '最新的社保政策是什么？',
  '企业研发费用加计扣除政策是怎样的？',
  '小微企业可以享受哪些税收优惠？',
  '个人所得税专项附加扣除有哪些项目？'
]

// ===== 提问 =====
async function ask() {
  if (!question.value.trim()) {
    ElMessage.warning('请输入问题')
    return
  }

  loading.value = true
  isStreaming.value = true
  resultContent.value = ''
  errorMessage.value = ''
  stopped = false

  try {
    const stream = streamBailianAgent(
      question.value,
      localStorage.getItem('token') || undefined
    )

    let full = ''

    for await (const chunk of stream) {
      if (stopped) break
      full += chunk
      resultContent.value = full
    }

  } catch (err: any) {
    errorMessage.value = err.message || '请求失败，请重试'
  } finally {
    loading.value = false
    isStreaming.value = false
  }
}

// ===== 停止生成（UI 级）=====
function cancelStream() {
  stopped = true
  loading.value = false
  isStreaming.value = false
}
</script>

<style scoped>
.box {
  padding: 16px;
}

.row {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 20px;
}

.row .el-input {
  flex: 1;
}

.streaming-status {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 16px 0;
  padding: 8px 12px;
  background-color: var(--el-color-primary-light-9);
  border-radius: 4px;
  color: var(--el-color-primary);
}

.result {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--el-border-color);
}

.label {
  font-weight: 900;
  margin-bottom: 12px;
  font-size: 16px;
}

.answer {
  white-space: pre-wrap;
  line-height: 1.7;
  padding: 12px;
  background-color: var(--el-fill-color-light);
  border-radius: 6px;
  min-height: 100px;
  border-left: 4px solid var(--el-color-primary);
}

.placeholder {
  margin-top: 30px;
  text-align: center;
  opacity: 0.75;
}

.example-item {
  padding: 12px 16px;
  background-color: var(--el-fill-color-light);
  border-radius: 8px;
  cursor: pointer;
  margin-bottom: 8px;
}

.example-item:hover {
  background-color: var(--el-color-primary-light-9);
}

.error-message {
  margin-top: 20px;
}

@media (max-width: 720px) {
  .row {
    flex-direction: column;
  }
}
</style>
