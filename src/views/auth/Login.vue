<template>
  <div class="wrap glass">
    <div class="left">
      <div class="brand">
        <div class="mark">AI</div>
        <div>
          <div class="name">校园智能助手</div>
          <div class="sub">Smart Campus Assistant</div>
        </div>
      </div>

      <div class="slogan">让校园服务更简单，让信息获取更快速。</div>
      <div class="tips">
        <div class="tip">• 支持会话式查询：课表、成绩、校园卡、公告</div>
        <div class="tip">• 支持报修创建与进度跟踪</div>
        <div class="tip">• 支持流式 AI 回复，实时输出更丝滑</div>
      </div>
    </div>

    <div class="right">
      <el-tabs v-model="tab" class="tabs" stretch>
        <el-tab-pane label="密码登录" name="pwd">
          <el-form :model="pwd" label-position="top" @submit.prevent>
            <el-form-item label="学号 / 工号">
              <el-input v-model="pwd.userNo" placeholder="例如：2020123456" />
            </el-form-item>
            <el-form-item label="密码">
              <el-input v-model="pwd.password" type="password" show-password />
            </el-form-item>
            <el-button type="primary" :loading="loading" style="width: 100%" @click="loginPwd">
              登录
            </el-button>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="短信登录" name="sms">
          <el-form :model="sms" label-position="top" @submit.prevent>
            <el-form-item label="手机号">
              <el-input v-model="sms.phone" placeholder="用于接收验证码" />
            </el-form-item>
            <el-form-item label="验证码">
              <div class="code-row">
                <el-input v-model="sms.verifyCode" placeholder="6 位验证码" />
                <el-button :disabled="countdown > 0" @click="sendCode">
                  {{ countdown > 0 ? countdown + 's' : '发送验证码' }}
                </el-button>
              </div>
            </el-form-item>
            <el-button type="primary" :loading="loading" style="width: 100%" @click="loginSms">
              登录
            </el-button>
          </el-form>
        </el-tab-pane>
      </el-tabs>

      <div class="footer">登录即代表同意校园信息化服务协议</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const tab = ref<'pwd' | 'sms'>('pwd')
const loading = ref(false)

const pwd = reactive({
  userNo: '',
  password: ''
})

const sms = reactive({
  userNo: '',
  phone: '',
  verifyCode: ''
})

const countdown = ref(0)
let timer: number | null = null

function startCountdown() {
  countdown.value = 60
  timer && window.clearInterval(timer)
  timer = window.setInterval(() => {
    countdown.value -= 1
    if (countdown.value <= 0 && timer) {
      window.clearInterval(timer)
      timer = null
    }
  }, 1000)
}

async function loginPwd() {
  if (!pwd.userNo || !pwd.password) return ElMessage.warning('请填写完整')
  loading.value = true
  try {
    await auth.loginByPassword(pwd.userNo, pwd.password)
    ElMessage.success('登录成功')
    router.replace((route.query.redirect as string) || '/assistant')
  } finally {
    loading.value = false
  }
}

async function sendCode() {
  if (!sms.phone) return ElMessage.warning('请先填写学号与手机号')
  await auth.sendSms(sms.userNo, sms.phone)
  ElMessage.success('验证码已发送')
  startCountdown()
}

async function loginSms() {
  if (!sms.userNo || !sms.verifyCode) return ElMessage.warning('请填写完整')
  loading.value = true
  try {
    await auth.loginBySms(sms.userNo, sms.verifyCode)
    ElMessage.success('登录成功')
    router.replace((route.query.redirect as string) || '/assistant')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.wrap {
  width: min(980px, 96vw);
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  overflow: hidden;
}

.left {
  padding: 28px;
  border-right: 1px solid rgba(255, 255, 255, 0.10);
}

.right {
  padding: 22px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.mark {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, rgba(79, 70, 229, 0.90), rgba(14, 165, 233, 0.85));
  box-shadow: 0 12px 36px rgba(79, 70, 229, 0.30);
  font-weight: 900;
}

.name {
  font-size: 16px;
  font-weight: 900;
}

.sub {
  font-size: 12px;
  opacity: 0.75;
}

.slogan {
  font-size: 15px;
  font-weight: 700;
  margin: 10px 0 18px;
}

.tips {
  display: grid;
  gap: 10px;
  opacity: 0.85;
  font-size: 13px;
}

.code-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
}

.footer {
  margin-top: 14px;
  font-size: 12px;
  opacity: 0.7;
}

@media (max-width: 880px) {
  .wrap {
    grid-template-columns: 1fr;
  }
  .left {
    display: none;
  }
}
</style>
