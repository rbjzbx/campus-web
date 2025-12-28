<template>
  <div class="page">
    <div class="page-title">
      <h2>课程表</h2>
      <div class="desc">查询指定周（week）的课程表</div>
    </div>

    <div class="toolbar glass">
      <el-input-number v-model="week" :min="1" :max="30" />
      <el-button type="primary" round @click="load" :loading="loading">查询</el-button>
      <div class="hint">返回字段依后端为准，本页先做通用展示</div>
    </div>

    <div class="glass box">
      <el-table :data="items" style="width: 100%" size="small">
        <el-table-column label="原始数据" min-width="560">
          <template #default="{ row }">
            <pre class="pre">{{ row }}</pre>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import * as TimetableAPI from '@/api/modules/timetable'

const week = ref(1)
const loading = ref(false)
const items = ref<any[]>([])

async function load() {
  loading.value = true
  try {
    items.value = await TimetableAPI.getWeekTimetable(week.value)
  } finally {
    loading.value = false
  }
}

onMounted(load)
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

.pre {
  margin: 0;
  white-space: pre-wrap;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New",
    monospace;
  font-size: 12px;
  opacity: 0.9;
}
</style>
