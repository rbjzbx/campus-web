<template>
  <div class="page">
    <div class="page-title">
      <h2>创建报修</h2>
      <div class="desc">提交宿舍报修单，支持上传图片</div>
    </div>

    <div class="glass box">
      <el-form :model="form" label-position="top" style="max-width: 720px" @submit.prevent>
        <el-form-item label="类型" required>
          <el-input v-model="form.type" placeholder="例如：水电、空调、门锁…" />
        </el-form-item>
        <el-form-item label="宿舍" required>
          <el-input v-model="form.dorm" placeholder="例如：A1-302" />
        </el-form-item>
        <el-form-item label="问题描述" required>
          <el-input
            v-model="form.descText"
            type="textarea"
            :autosize="{ minRows: 3, maxRows: 8 }"
            placeholder="尽量描述清楚：何时发生、现象、影响范围…"
          />
        </el-form-item>

        <el-form-item label="图片（可选）">
          <el-upload
            action=""
            :auto-upload="false"
            :show-file-list="false"
            :on-change="onPick"
          >
            <el-button>选择图片</el-button>
          </el-upload>
          <div v-if="preview" class="preview">
            <img :src="preview" alt="preview" />
          </div>
        </el-form-item>

        <div class="actions">
          <el-button round @click="back">取消</el-button>
          <el-button type="primary" round :loading="loading" @click="submit">提交报修</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import * as RepairAPI from '@/api/modules/repair'
import { uploadFile } from '@/api/modules/auth'

const router = useRouter()

const form = reactive({
  type: '',
  dorm: '',
  descText: '',
  imageUrl: ''
})

const loading = ref(false)
const preview = ref('')

async function onPick(file: any) {
  const raw: File = file.raw
  if (!raw) return
  preview.value = URL.createObjectURL(raw)

  loading.value = true
  try {
    const url = await uploadFile(raw)
    form.imageUrl = url
    ElMessage.success('图片已上传')
  } finally {
    loading.value = false
  }
}

function back() {
  router.push('/repairs')
}

async function submit() {
  if (!form.type || !form.dorm || !form.descText) return ElMessage.warning('请填写完整')
  loading.value = true
  try {
    const id = await RepairAPI.createRepair({
      type: form.type,
      dorm: form.dorm,
      descText: form.descText,
      imageUrl: form.imageUrl || undefined
    })
    ElMessage.success(`提交成功（ID: ${id}）`)
    router.push('/repairs')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.box {
  padding: 16px;
}

.actions {
  display: flex;
  gap: 10px;
}

.preview {
  margin-top: 10px;
}

.preview img {
  width: 260px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.14);
}
</style>
