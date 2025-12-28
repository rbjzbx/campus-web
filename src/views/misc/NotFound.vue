<template>
  <div class="nf glass">
    <div class="code">404</div>
    <div class="title">页面不存在</div>
    <div class="desc">你访问的页面可能已删除或暂不可用</div>
    <el-button type="primary" round @click="$router.push('/assistant')">回到智能助手</el-button>
  </div>
</template>

<style scoped>
.nf {
  width: min(520px, 92vw);
  padding: 22px;
  text-align: center;
}

.code {
  font-size: 46px;
  font-weight: 1000;
}

.title {
  font-weight: 900;
  margin-top: 6px;
}

.desc {
  opacity: 0.75;
  margin: 10px 0 16px;
}
</style>
