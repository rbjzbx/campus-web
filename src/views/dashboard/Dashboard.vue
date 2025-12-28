<template>
  <div class="page">
    <div class="page-title">
      <h2>概览</h2>
      <div class="desc">一眼看到最重要的校园信息</div>
    </div>

    <div class="grid">
      <div class="card glass">
        <div class="k">校园卡余额</div>
        <div class="v">{{ balanceText }}</div>
        <div class="s">{{ card?.lost ? '已挂失' : '正常' }}</div>
      </div>
      <div class="card glass">
        <div class="k">最新公告</div>
        <div class="v">{{ notices?.[0]?.title || '—' }}</div>
        <div class="s">{{ notices?.[0]?.created_at || '' }}</div>
      </div>
      <div class="card glass">
        <div class="k">我的报修</div>
        <div class="v">{{ repairs.length }}</div>
        <div class="s">最近一周的报修单数量</div>
      </div>
    </div>

    <div class="split">
      <div class="glass box">
        <div class="box-title">快捷入口</div>
        <div class="actions">
          <el-button round @click="go('/assistant')">问问助手</el-button>
          <el-button round @click="go('/grades')">查成绩</el-button>
          <el-button round @click="go('/timetable')">看课表</el-button>
          <el-button round @click="go('/repairs/new')">我要报修</el-button>
        </div>
      </div>

      <div class="glass box">
        <div class="box-title">最近公告</div>
        <el-table :data="notices" size="small" style="width: 100%" @row-click="onRow">
          <el-table-column prop="title" label="标题" min-width="240" />
          <el-table-column prop="type" label="类型" width="110" />
          <el-table-column prop="created_at" label="时间" width="180" />
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import * as CardAPI from '@/api/modules/card'
import * as NoticeAPI from '@/api/modules/notice'
import * as RepairAPI from '@/api/modules/repair'
import type { CardVO, Notice, Repair } from '@/api/types'

const router = useRouter()

const card = ref<CardVO | null>(null)
const notices = ref<Notice[]>([])
const repairs = ref<Repair[]>([])

const balanceText = computed(() => {
  if (!card.value) return '—'
  return `${card.value.balance.toFixed(2)} 元`
})

function go(path: string) {
  router.push(path)
}

function onRow(row: Notice) {
  router.push(`/notices/${row.id}`)
}

onMounted(async () => {
  try {
    card.value = await CardAPI.getBalance()
  } catch {}
  try {
    notices.value = await NoticeAPI.listNotices()
  } catch {}
  try {
    repairs.value = await RepairAPI.listRepairs()
  } catch {}
})
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.card {
  padding: 16px;
}

.k {
  font-size: 12px;
  opacity: 0.75;
}

.v {
  font-size: 22px;
  font-weight: 900;
  margin: 8px 0 6px;
}

.s {
  font-size: 12px;
  opacity: 0.75;
}

.split {
  margin-top: 14px;
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 14px;
}

.box {
  padding: 16px;
}

.box-title {
  font-weight: 900;
  margin-bottom: 10px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 980px) {
  .grid {
    grid-template-columns: 1fr;
  }
  .split {
    grid-template-columns: 1fr;
  }
}
</style>
