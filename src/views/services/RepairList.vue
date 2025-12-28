<template>
  <div class="page">
    <div class="page-title">
      <h2>报修服务</h2>
      <div class="desc">查看报修单，跟踪处理进度</div>
    </div>

    <div class="toolbar glass">
      <el-button type="primary" round @click="goNew">创建报修</el-button>
      <el-button round @click="load">刷新</el-button>
    </div>

    <el-table :data="repairs" class="glass" style="width: 100%" row-key="id">
      <el-table-column prop="id" label="#" width="90" />
      <el-table-column prop="type" label="类型" width="140" />
      <el-table-column prop="dorm" label="宿舍" width="140" />
      <el-table-column prop="status" label="状态" width="120" />
      <el-table-column label="描述" min-width="240">
        <template #default="{ row }">
          <span style="opacity: 0.85">{{ row.desc_text }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="140" fixed="right">
        <template #default="{ row }">
          <el-button size="small" @click="openProgress(row.id)">进度</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="progressVisible" title="报修进度" width="560px">
      <el-timeline>
        <el-timeline-item v-for="(p, idx) in progress" :key="idx" :timestamp="p.time">
          <div style="font-weight: 700">{{ p.status }}</div>
          <div style="opacity: 0.85" v-if="p.remark">{{ p.remark }}</div>
        </el-timeline-item>
      </el-timeline>
      <template #footer>
        <el-button @click="progressVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import * as RepairAPI from '@/api/modules/repair'
import type { Repair, RepairProgressItem } from '@/api/types'

const router = useRouter()
const repairs = ref<Repair[]>([])

const progressVisible = ref(false)
const progress = ref<RepairProgressItem[]>([])

function goNew() {
  router.push('/repairs/new')
}

async function load() {
  repairs.value = await RepairAPI.listRepairs()
}

async function openProgress(id: number) {
  progress.value = await RepairAPI.getRepairProgress(id)
  progressVisible.value = true
}

onMounted(load)
</script>

<style scoped>
.toolbar {
  padding: 12px;
  display: flex;
  gap: 10px;
  margin-bottom: 14px;
}
</style>
