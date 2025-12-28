<template>
  <div class="logo">
    <div class="mark">
      <span>AI</span>
    </div>
    <div v-if="!collapsed" class="text">
      <div class="name">校园智能助手</div>
      <div class="sub">Smart Campus</div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ collapsed?: boolean }>()
</script>

<style scoped>
.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 4px 12px 4px;
}

.mark {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: radial-gradient(16px circle at 30% 30%, rgba(255, 255, 255, 0.55), transparent 60%),
    linear-gradient(135deg, rgba(79, 70, 229, 0.90), rgba(14, 165, 233, 0.85));
  box-shadow: 0 10px 30px rgba(79, 70, 229, 0.25);
}

.mark span {
  font-weight: 800;
  letter-spacing: 0.6px;
}

.text .name {
  font-size: 14px;
  font-weight: 700;
}

.text .sub {
  font-size: 12px;
  opacity: 0.75;
}
</style>
