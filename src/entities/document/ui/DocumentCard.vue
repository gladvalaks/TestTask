<script setup lang="ts">
import * as constants from '@/constants';
import { validateImageUrl } from '@/shared/lib/vailidateImageUrl';

import * as Model from '../model';
import { ref, watchEffect } from 'vue';

const props = defineProps<{
  document: Model.Types.Document;
  isSelected: boolean
}>();

const emit = defineEmits<{
  documentSelected: [selectedDocument: Model.Types.Document];
}>();

const documentImg = ref<string>();
watchEffect(async () => {
  if (!props.document.image) {
    documentImg.value = constants.BASE_IMAGE_URL;
    return;
  }

  documentImg.value = (await validateImageUrl(props.document.image))
    ? props.document.image
    : constants.BASE_IMAGE_URL;
});
</script>

<template>
  <div
    class="document-card"
    :class="{'document-card--selected': isSelected}"
    @click="emit('documentSelected', document)"
  >
    <div :style="{backgroundImage: `url(${documentImg})`}" class="document-card__image" />
    <div class="document-card__text">
      <div class="document-card__name">
        {{ document.name }}
      </div>
      <div class="document-card__size">
        12 MB
      </div>
    </div>
  </div>
</template>

<style scoped>
.document-card {
  box-sizing: border-box;

  display: flex;

  border-radius: 10px;

  overflow: hidden;

  border: 1px solid #E0E0E0;

  .document-card__image {
    box-sizing: border-box;

    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    width: 70px;
    height: 70px;

    border-right: 1px solid #E0E0E0;
  }

  .document-card__text {
    flex-grow: 1;
    padding: 15px;

    font-size: 14px;
  }

  .document-card__name {
    margin-bottom: 6px;

    font-weight: 600;
    color: #212529;
  }

  .document-card__size {
    font-weight: 400;
    color: #6C757D;
  }
}

.document-card--selected {
  .document-card__text {
    background-color: #0D6EFD;
  }

  .document-card__image {
    border: none;
  }

  .document-card__name {
    color: #F8F9FA;
  }

  .document-card__size {
    color: #DEE2E6;
  }
}
</style>
