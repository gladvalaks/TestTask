<script setup lang="ts">
import { useDocumentSearch } from '../model/composables/useDocumentSearch'

const { query, store } = useDocumentSearch()
</script>

<template>
  <div class="search">
    <input
      v-model="query"
      type="text"
      placeholder="Поиск по названию..."
      class="search__input"
    />

    <div v-if="store.error" class="search__error">{{ store.error }}</div>
  </div>
</template>

<style scoped>
.search {
  display: flex;
  align-items: center;
  gap: 8px;
}

.search__input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.search__loading {
  font-size: 12px;
  color: #666;
}

.search__error {
  color: red;
  font-size: 12px;
}
</style>
