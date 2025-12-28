<template>
  <div class="row" :class="role">
    <div class="bubble glass" :class="role">
      <div
        v-if="role === 'assistant' && thinking"
        class="thinking"
      >
        <div class="thinking-title">思考</div>
        <div class="thinking-body">{{ thinking }}</div>
      </div>

      <div class="content" v-html="html"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { marked } from 'marked'

const props = defineProps<{
  role: 'user' | 'assistant' | 'system'
  content: string
  thinking?: string
}>()

marked.setOptions({
  breaks: true // ✅ 单个换行也当成 <br>
})

const html = computed(() => {
  if (!props.content) return ''
  return marked.parse(props.content)
})
</script>

<style scoped>
.row {
  display: flex;
  padding: 6px 0;
}

.row.user {
  justify-content: flex-end;
}

.row.assistant {
  justify-content: flex-start;
}

.bubble {
  max-width: min(720px, 88%);
  padding: 12px;
  border-radius: 18px;
  line-height: 1.6;
  font-size: 14px;
}

.bubble.user {
  background: rgba(79, 70, 229, 0.20);
  border-color: rgba(79, 70, 229, 0.25);
}

.content :deep(p) {
  margin: 0.35em 0;
}

.content :deep(pre) {
  overflow: auto;
  padding: 12px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.22);
}

.content :deep(code) {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
    "Liberation Mono", "Courier New", monospace;
}

.thinking {
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.06);
}

.thinking-title {
  font-size: 12px;
  opacity: 0.75;
  margin-bottom: 6px;
}

.thinking-body {
  font-size: 13px;
  opacity: 0.88;
  white-space: pre-wrap;
}
</style>
