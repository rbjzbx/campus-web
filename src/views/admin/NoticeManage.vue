<template>
  <div class="page">
    <div class="page-title">
      <h2>公告管理</h2>
      <div class="desc">创建 / 编辑 / 删除公告</div>
    </div>

    <div class="toolbar glass">
      <el-button type="primary" round @click="openEditor()">新建公告</el-button>
      <el-button round @click="load">刷新</el-button>
    </div>

    <el-table :data="list" class="glass" style="width: 100%" row-key="id">
      <el-table-column prop="id" label="#" width="90" />
      <el-table-column prop="type" label="类型" width="140" />
      <el-table-column prop="title" label="标题" min-width="260" />
      <el-table-column prop="created_at" label="创建时间" width="180" />
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button size="small" @click="openEditor(row)">编辑</el-button>
          <el-button size="small" type="danger" plain @click="del(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="visible" :title="editing?.id ? '编辑公告' : '新建公告'" width="720px">
      <el-form label-position="top" :model="form">
        <el-form-item label="类型" required>
          <el-input v-model="form.type" placeholder="例如：SYSTEM" />
        </el-form-item>
        <el-form-item label="标题" required>
          <el-input v-model="form.title" />
        </el-form-item>
        <el-form-item label="内容" required>
          <el-input v-model="form.content" type="textarea" :autosize="{ minRows: 5, maxRows: 10 }" />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" :loading="saving" @click="save">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as AdminAPI from '@/api/modules/admin'
import type { Notice } from '@/api/types'

const list = ref<Notice[]>([])
const visible = ref(false)
const saving = ref(false)
const editing = ref<Notice | null>(null)

const form = reactive({
  id: 0,
  type: 'SYSTEM',
  title: '',
  content: ''
})

function openEditor(n?: Notice) {
  editing.value = n || null
  form.id = n?.id || 0
  form.type = n?.type || 'SYSTEM'
  form.title = n?.title || ''
  form.content = n?.content || ''
  visible.value = true
}

async function load() {
  list.value = await AdminAPI.adminNoticeList()
}

async function save() {
  if (!form.type || !form.title || !form.content) return ElMessage.warning('请填写完整')
  saving.value = true
  try {
    await AdminAPI.adminNoticeSave({
      id: form.id || undefined,
      type: form.type,
      title: form.title,
      content: form.content
    })
    ElMessage.success('已保存')
    visible.value = false
    await load()
  } finally {
    saving.value = false
  }
}

async function del(id: number) {
  await ElMessageBox.confirm('确定删除该公告吗？', '提示', { type: 'warning' })
  await AdminAPI.adminNoticeDelete(id)
  ElMessage.success('已删除')
  await load()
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
