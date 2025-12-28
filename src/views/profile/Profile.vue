<template>
  <div class="page">
    <div class="page-title">
      <h2>个人中心</h2>
      <div class="desc">查看与更新个人资料、绑定手机号</div>
    </div>

    <div class="grid">
      <div class="glass box">
        <div class="title">我的资料</div>
        <div class="profile">
          <el-avatar :size="64" :src="auth.user?.avatar" />
          <div>
            <div class="name">{{ auth.user?.nickname || auth.user?.user_no }}</div>
            <div class="meta">{{ auth.user?.college }} · {{ auth.user?.dept }}</div>
            <div class="meta">角色：{{ auth.user?.role }} · 状态：{{ auth.user?.status }}</div>
          </div>
        </div>

        <el-divider />

        <el-form label-position="top" :model="form" style="max-width: 520px">
          <el-form-item label="昵称">
            <el-input v-model="form.nickname" />
          </el-form-item>
          <el-form-item label="学院">
            <el-input v-model="form.college" />
          </el-form-item>
          <el-form-item label="院系">
            <el-input v-model="form.dept" />
          </el-form-item>
          <el-form-item label="头像 URL">
            <el-input v-model="form.avatar" placeholder="可填图片链接" />
          </el-form-item>

          <el-button type="primary" round :loading="saving" @click="save">保存</el-button>
        </el-form>
      </div>

      <div class="glass box">
        <div class="title">绑定手机号</div>
        <el-form label-position="top" :model="phoneForm" style="max-width: 520px">
          <el-form-item label="手机号">
            <el-input v-model="phoneForm.phone" />
          </el-form-item>
          <el-form-item label="验证码">
            <el-input v-model="phoneForm.verifyCode" />
          </el-form-item>
          <el-button type="primary" round :loading="binding" @click="bind">绑定</el-button>
        </el-form>

        <el-divider />
        <el-button plain round type="danger" @click="logout">退出登录</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watchEffect } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { updateProfile } from '@/api/modules/profile'
import { bindPhone } from '@/api/modules/auth'

const router = useRouter()
const auth = useAuthStore()

const saving = ref(false)
const binding = ref(false)

const form = reactive({
  nickname: '',
  avatar: '',
  college: '',
  dept: ''
})

watchEffect(() => {
  if (!auth.user) return
  form.nickname = auth.user.nickname || ''
  form.avatar = auth.user.avatar || ''
  form.college = auth.user.college || ''
  form.dept = auth.user.dept || ''
})

const phoneForm = reactive({
  phone: '',
  verifyCode: ''
})

async function save() {
  saving.value = true
  try {
    await updateProfile({
      nickname: form.nickname,
      avatar: form.avatar,
      college: form.college,
      dept: form.dept
    })
    await auth.fetchMe()
    ElMessage.success('已保存')
  } finally {
    saving.value = false
  }
}

async function bind() {
  if (!phoneForm.phone || !phoneForm.verifyCode) return ElMessage.warning('请填写完整')
  binding.value = true
  try {
    await bindPhone({ phone: phoneForm.phone, verifyCode: phoneForm.verifyCode })
    ElMessage.success('绑定成功')
    await auth.fetchMe()
  } finally {
    binding.value = false
  }
}

async function logout() {
  await auth.logout()
  router.replace('/login')
}
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 14px;
}

.box {
  padding: 16px;
}

.title {
  font-weight: 900;
  margin-bottom: 10px;
}

.profile {
  display: flex;
  gap: 12px;
  align-items: center;
}

.name {
  font-weight: 900;
  font-size: 16px;
}

.meta {
  font-size: 12px;
  opacity: 0.75;
  margin-top: 4px;
}

@media (max-width: 980px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
