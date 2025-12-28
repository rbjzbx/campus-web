<template>
  <div class="page">
    <div class="page-title">
      <h2>校园卡</h2>
      <div class="desc">余额、交易流水、挂失/解挂</div>
    </div>

    <div class="grid">
      <div class="glass box">
        <div class="k">余额</div>
        <div class="v">{{ balanceText }}</div>
        <div class="row">
          <el-tag :type="card?.lost ? 'danger' : 'success'">{{ card?.lost ? '已挂失' : '正常' }}</el-tag>
          <el-button size="small" round @click="toggleLoss" :loading="loading">
            {{ card?.lost ? '解除挂失' : '挂失' }}
          </el-button>
          <el-button size="small" round @click="load">刷新</el-button>
        </div>
      </div>

      <div class="glass box">
        <div class="box-title">交易流水</div>
        <el-table :data="txns" size="small" style="width: 100%">
          <el-table-column prop="time" label="时间" width="180" />
          <el-table-column prop="type" label="类型" width="140" />
          <el-table-column prop="amount" label="金额" width="120" />
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import * as CardAPI from '@/api/modules/card'
import type { CardTxn, CardVO } from '@/api/types'

const card = ref<CardVO | null>(null)
const txns = ref<CardTxn[]>([])
const loading = ref(false)

const balanceText = computed(() => {
  if (!card.value) return '—'
  return `${card.value.balance.toFixed(2)} 元`
})

async function load() {
  loading.value = true
  try {
    card.value = await CardAPI.getBalance()
    txns.value = await CardAPI.listTxns()
  } finally {
    loading.value = false
  }
}

async function toggleLoss() {
  if (!card.value) return
  loading.value = true
  try {
    if (card.value.lost) {
      await CardAPI.unlossCard()
      ElMessage.success('已解除挂失')
    } else {
      await CardAPI.lossCard()
      ElMessage.success('已挂失')
    }
    await load()
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 14px;
}

.box {
  padding: 16px;
}

.k {
  font-size: 12px;
  opacity: 0.75;
}

.v {
  font-size: 26px;
  font-weight: 900;
  margin: 10px 0 12px;
}

.row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.box-title {
  font-weight: 900;
  margin-bottom: 10px;
}

@media (max-width: 980px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
