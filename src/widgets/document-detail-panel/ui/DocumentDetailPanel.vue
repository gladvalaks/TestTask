<script setup lang="ts">
import { ref, watchEffect } from 'vue';

import * as constants from '@/constants';

import { validateImageUrl } from '@/shared/lib/vailidateImageUrl';

import * as documentEntity from '@/entities/document';

import * as deleteDocumentFeature from '@/features/delete-document';
import * as downloadDocumentFeature from '@/features/download-document';


const props = defineProps<{selectedDocument: documentEntity.Model.Types.Document}>();

const documentImg = ref<string>();
const isImageValid = ref<boolean>(false);

watchEffect(async () => {
  if (!props.selectedDocument.image) {
    documentImg.value = constants.BASE_IMAGE_URL;
    return;
  }

  isImageValid.value = await validateImageUrl(props.selectedDocument.image);
  documentImg.value = isImageValid.value ? props.selectedDocument.image : constants.BASE_IMAGE_URL;
});
</script>

<template>
  <div class="document-detail-panel">
    <div
      class="document-detail-panel__image"
      :style="{backgroundImage: `url(${documentImg})`}"
    />
    <div class="document-detail-panel__text">
      <div class="document-detail-panel__header">
        <h2 class="document-detail-panel__name">
          {{ props.selectedDocument.name }}
        </h2>
        <div class="document-detail-panel__actions">
          <downloadDocumentFeature.UI.DownloadDocumentButton :document="selectedDocument" />
          <deleteDocumentFeature.UI.DeleteDocumentButton :document="selectedDocument" :is-deleteble="isImageValid"/>
        </div>
      </div>

      <div class="document-detail-panel__description">
        <h2 class="document-detail-panel__description-title">
          Описание:
        </h2>
        <div class="document-detail-panel__description-text">
          {{ props.selectedDocument.description }}
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.document-detail-panel {
  display: flex;
  gap: 60px;
  flex-wrap: wrap;

  max-width: 100%;

  box-sizing: border-box;
  padding: 30px;

  .document-detail-panel__image {
    background-size: contain;
    width: 424px;
    height: 286px;
  }

  .document-detail-panel__text {
    flex: 1 0 200px;

    .document-detail-panel__header {
      .document-detail-panel__actions {
        max-width: 245px;

        display: flex;
        gap: 17px;

        margin-top: 14px;
      }
    }

    .document-detail-panel__description {
      margin-top: 48px;

      .document-detail-panel__description-text {
        margin-top: 14px;
        font-weight: 400;
        font-size: 14px;
      }
    }
  }
}
</style>
