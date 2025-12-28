<template>
  <div class="page">
    <div class="page-title">
      <h2>用户管理</h2>
      <div class="desc">查询用户、重置密码</div>
    </div>

    <div class="toolbar glass">
      <el-input v-model="keyword" placeholder="关键字（可选）" style="width: 240px" />
      <el-button round @click="load">查询</el-button>
    </div>

    <el-table :data="list" class="glass" style="width: 100%" row-key="id">
      <el-table-column prop="id" label="#" width="90" />
      <el-table-column prop="user_no" label="学号" width="160" />
      <el-table-column prop="nickname" label="昵称" min-width="180" />
      <el-table-column prop="role" label="角色" width="120" />
      <el-table-column prop="status" label="状态" width="90" />
      <el-table-column label="操作" width="160" fixed="right">
        <template #default="{ row }">
          <el-button size="small" @click="openReset(row.id)">重置密码</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="visible" title="重置密码" width="520px">
      <el-form label-position="top" :model="reset">
        <el-form-item label="新密码" required>
          <el-input v-model="reset.newPwd" type="password" show-password />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" :loading="saving" @click="doReset">确认</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import * as AdminAPI from '@/api/modules/admin'
import type { UserAdminItem } from '@/api/types'

const keyword = ref('')
const list = ref<UserAdminItem[]>([])

const visible = ref(false)
const saving = ref(false)
const reset = reactive({ userId: 0, newPwd: '' })

async function load() {
  list.value = await AdminAPI.adminUserList({ keyword: keyword.value || undefined })
}

function openReset(userId: number) {
  reset.userId = userId
  reset.newPwd = ''
  visible.value = true
}

async function doReset() {
  if (!reset.newPwd) return ElMessage.warning('请输入新密码')
  saving.value = true
  try {
    await AdminAPI.adminResetPwd({ userId: reset.userId, newPwd: reset.newPwd })
    ElMessage.success('已重置')
    visible.value = false
  } finally {
    saving.value = false
  }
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
