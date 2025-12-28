<template>
  <div class="page">
    <div class="page-title">
      <h2>公告详情</h2>
      <div class="desc">当前页面通过列表数据本地匹配（后端若补充详情接口可替换）</div>
    </div>

    <div class="glass box" v-if="notice">
      <div class="title">{{ notice.title }}</div>
      <div class="meta">
        <el-tag size="small">{{ notice.type }}</el-tag>
        <span>{{ notice.created_at }}</span>
      </div>
      <div class="content">{{ notice.content }}</div>
    </div>

    <div v-else class="glass box">未找到该公告，可能已删除</div>

    <div class="actions">
      <el-button round @click="back">返回列表</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import * as NoticeAPI from '@/api/modules/notice'
import type { Notice } from '@/api/types'

const route = useRoute()
const router = useRouter()

const list = ref<Notice[]>([])

const id = computed(() => Number(route.params.id))
const notice = computed(() => list.value.find((x) => x.id === id.value))

async function load() {
  list.value = await NoticeAPI.listNotices()
}

function back() {
  router.push('/notices')
}

onMounted(load)
</script>

<style scoped>
.box {
  padding: 16px;
}

.title {
  font-weight: 900;
  font-size: 18px;
}

.meta {
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  opacity: 0.85;
}

.content {
  margin-top: 14px;
  white-space: pre-wrap;
  line-height: 1.7;
  opacity: 0.88;
}

.actions {
  margin-top: 14px;
}
</style>
