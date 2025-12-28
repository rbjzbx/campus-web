<template>
  <div class="page">
    <div class="page-title">
      <h2>系统配置</h2>
      <div class="desc">写入配置键值（示例：公告开关、模型默认值等）</div>
    </div>

    <div class="glass box">
      <el-form label-position="top" :model="form" style="max-width: 520px">
        <el-form-item label="Key" required>
          <el-input v-model="form.key" placeholder="例如：assistant.defaultModel" />
        </el-form-item>
        <el-form-item label="Value" required>
          <el-input v-model="form.value" placeholder="例如：qwen" />
        </el-form-item>
        <el-button type="primary" round :loading="saving" @click="save">保存</el-button>
      </el-form>

      <el-divider />

      <div class="title">操作日志（示例）</div>
      <el-button size="small" @click="loadLogs">刷新日志</el-button>
      <el-table :data="logs" size="small" style="width: 100%; margin-top: 10px">
        <el-table-column prop="time" label="时间" width="180" />
        <el-table-column prop="action" label="动作" width="160" />
        <el-table-column prop="detail" label="详情" min-width="260" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import * as AdminAPI from '@/api/modules/admin'

const saving = ref(false)
const form = reactive({ key: '', value: '' })

const logs = ref<any[]>([])

async function save() {
  if (!form.key || !form.value) return ElMessage.warning('请填写完整')
  saving.value = true
  try {
    await AdminAPI.adminSetConfig({ key: form.key, value: form.value })
    ElMessage.success('已保存')
  } finally {
    saving.value = false
  }
}

async function loadLogs() {
  logs.value = await AdminAPI.adminOpLogList({ page: 1, size: 20 })
}
</script>

<style scoped>
.box {
  padding: 16px;
}

.title {
  font-weight: 900;
  margin-bottom: 8px;
}
</style>
