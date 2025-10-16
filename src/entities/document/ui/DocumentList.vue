<script setup lang="ts">
import * as Model from '../model';
import DocumentCard from './DocumentCard.vue';

defineProps<{documents: Model.Types.Document[]; selectedDocumentId?: number}>();
const emit = defineEmits<{
  documentSelected: [selectedDocument: Model.Types.Document];
}>();
</script>
<template>
<div class="document-list">
  <DocumentCard
    class="document-card"
    v-for="document in documents"
    :key="document.id"
    :document="document"
    :is-selected="document.id === selectedDocumentId"
    @document-selected="(selectedDocument) => emit('documentSelected', selectedDocument)"
  />
</div>
</template>

<style scoped>
.document-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.document-card {
  cursor: pointer;
}
</style>
