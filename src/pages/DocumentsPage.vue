<script setup lang="ts">
import { ref, watchEffect } from 'vue';

import * as DocumentEntity from '@/entities/document/';

import DocumentSearch from '@/features/documents-search/ui/DocumentSearch.vue';

import * as DocumentDetailPanelWidget from '@/widgets/document-detail-panel';

const documentsStore = DocumentEntity.Model.Store.useDocumentStore();

const selectedDocument = ref<DocumentEntity.Model.Types.Document>();

watchEffect(() => {
  if (!documentsStore.documents.find((document) => document.id === selectedDocument.value?.id)) {
    selectedDocument.value = undefined;
  }
})
</script>

<template>
  <div class="documents-page">
    <div class="documents-page__side-panel">
      <div class="documents-page__search">
        <h2 class="documents-page__search-title">
          Поиск документа
        </h2>
        <DocumentSearch />
      </div>
      <div class="documents-page__result">
        <h2 class="documents-page__result-title">
          Результаты
        </h2>
        <DocumentEntity.UI.DocumentList
          :documents="documentsStore.documents"
          :selected-document-id="selectedDocument?.id"
          @document-selected="(document) => selectedDocument = document"
        />
      </div>
    </div>
    <div class="documents-page__main-content">
      <DocumentDetailPanelWidget.UI.DocumentDetailPanel v-if="selectedDocument" :selected-document="selectedDocument"/>
      <div v-else class="documents-page__main-content-alt">
        <div class="documents-page__main-content-alt-text">
          Выберите документ, чтобы посмотреть его содержимое
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.documents-page {
  height: 100%;
  display: grid;
  grid-template-columns: 282px 1fr;

  border-radius: 10px;
  border: 1px solid #E0E0E0;

  overflow: hidden;

  .documents-page__side-panel {
    padding: 27px 22px 22px 20px;
    border-right: 2px solid #E0E0E0;
  }

  .documents-page__search {
    margin-bottom: 40px;
  }

  .documents-page__search-title {
    margin-bottom: 14px;
  }

  .documents-page__main-content-alt {
    height: 100%;

    display: flex;
    align-items: center;
    justify-content: center;
  }

  .documents-page__main-content-alt-text {
    font-weight: 400;
    font-size: 14px;
    color: #6C758D;
  }
}
</style>
