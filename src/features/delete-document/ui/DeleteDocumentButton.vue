<script setup lang="ts">
import * as documentEntity from '@/entities/document';

const props = defineProps<{
  document: documentEntity.Model.Types.Document;
  isDeleteble: boolean;
}>();

const store = documentEntity.Model.Store.useDocumentStore();

function deleteDocument() {
  if (!props.document.image || !props.isDeleteble) {
    return;
  }

  store.deleteDocumentById(props.document.id);
}
</script>

<template>
  <button
    class="button button--red"
    :disabled="!props.document.image || !props.isDeleteble"
    @click="deleteDocument"
  >
    Удалить
  </button>
</template>
