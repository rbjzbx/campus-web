<template>
  <div class="page">
    <div class="page-title">
      <h2>公告通知</h2>
      <div class="desc">按类型筛选，点击查看详情</div>
    </div>

    <div class="toolbar glass">
      <el-select v-model="type" placeholder="类型（可选）" clearable style="width: 200px" @change="load">
        <el-option label="系统" value="SYSTEM" />
        <el-option label="教学" value="TEACHING" />
        <el-option label="活动" value="EVENT" />
      </el-select>
      <el-button @click="load">刷新</el-button>
    </div>

    <div class="list">
      <div v-for="n in notices" :key="n.id" class="item glass" @click="open(n.id)">
        <div class="t">{{ n.title }}</div>
        <div class="m">
          <el-tag size="small">{{ n.type }}</el-tag>
          <span class="time">{{ n.created_at }}</span>
        </div>
        <div class="c">{{ n.content }}</div>
      </div>
    </div>

    <div v-if="!notices.length" class="empty glass">暂无公告</div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import * as NoticeAPI from '@/api/modules/notice'
import type { Notice } from '@/api/types'

const router = useRouter()
const notices = ref<Notice[]>([])
const type = ref<string>('')

function open(id: number) {
  router.push(`/notices/${id}`)
}

async function load() {
  notices.value = await NoticeAPI.listNotices({ type: type.value || undefined })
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

.list {
  display: grid;
  gap: 12px;
}

.item {
  padding: 14px;
  cursor: pointer;
}

.item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.t {
  font-weight: 900;
}

.m {
  margin-top: 8px;
  display: flex;
  align-items: center;
  gap: 10px;
  opacity: 0.85;
}

.time {
  font-size: 12px;
}

.c {
  margin-top: 10px;
  opacity: 0.80;
  font-size: 13px;
  max-height: 54px;
  overflow: hidden;
}

.empty {
  padding: 18px;
  opacity: 0.75;
}
</style>
