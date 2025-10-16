<script setup lang="ts">
import { downloadFile } from '@/shared/lib/downloadFile';

import * as documentEntity from '@/entities/document';

const props =  defineProps<{document: documentEntity.Model.Types.Document}>();
</script>

<template>
  <button
    class="button button--blue"
    @click="() => downloadFile(props.document.name,props.document.description)"
  >
    Скачать
  </button>
</template>
