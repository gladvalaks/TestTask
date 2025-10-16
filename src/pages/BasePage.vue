<script setup lang="ts">

</script>

<template>
  <div class="base-page">
    <div class="base-page__header header">
      <h1 class="header__title">
        MyApp
      </h1>
      <div class="header__subtitle">
        Username
      </div>
    </div>
    <div class="base-page__content">
      <RouterView />
    </div>
  </div>
</template>

<style scoped>
.base-page {
  height: 100dvh;

  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  padding: 40px 50px 58px 50px;

  .base-page__content{
    flex-grow: 1;
  }
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
