<template>
  <div class="page">
    <div class="page-title">
      <h2>成绩查询</h2>
      <div class="desc">输入学期（term）查询 GPA 与课程成绩</div>
    </div>

    <div class="toolbar glass">
      <el-input v-model="term" placeholder="例如：2024-2025-1" style="width: 220px" />
      <el-button type="primary" round @click="load" :loading="loading">查询</el-button>
      <div class="hint">提示：term 以你们学校后端定义为准</div>
    </div>

    <div class="glass box" v-if="data">
      <div class="summary">
        <div class="k">学期</div>
        <div class="v">{{ data.term }}</div>
        <div class="k">GPA</div>
        <div class="v">{{ data.gpa }}</div>
      </div>

      <el-table :data="data.items" style="width: 100%" size="small">
        <el-table-column prop="course" label="课程" min-width="220" />
        <el-table-column prop="credit" label="学分" width="120" />
        <el-table-column prop="score" label="成绩" width="120" />
      </el-table>
    </div>

    <div v-else class="glass box">暂无数据，请先查询</div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import * as GradeAPI from '@/api/modules/grade'
import type { GradeListVO } from '@/api/types'

const term = ref('')
const loading = ref(false)
const data = ref<GradeListVO | null>(null)

async function load() {
  if (!term.value) return ElMessage.warning('请输入学期 term')
  loading.value = true
  try {
    data.value = await GradeAPI.listGrades(term.value)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.toolbar {
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.hint {
  font-size: 12px;
  opacity: 0.75;
}

.box {
  padding: 16px;
}

.summary {
  display: grid;
  grid-template-columns: auto 1fr auto 1fr;
  gap: 10px;
  margin-bottom: 12px;
}

.k {
  opacity: 0.75;
  font-size: 12px;
}

.v {
  font-weight: 900;
}

@media (max-width: 720px) {
  .toolbar {
    flex-wrap: wrap;
  }
  .summary {
    grid-template-columns: auto 1fr;
  }
}
</style>
