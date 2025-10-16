import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Document } from './types'
import { fetchDocuments } from '../api'

export const useDocumentStore = defineStore('document', () => {
  const documents = ref<Document[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  async function loadDocuments(search: string){
    isLoading.value = true;
    error.value = null;

    try {
      const docs = await fetchDocuments(search);
      documents.value = docs;
    } catch (err: unknown) {
      if (err instanceof Error) {
        error.value = err.message;
      } else {
        error.value = String(err);
      }
      documents.value = [];
    } finally {
      isLoading.value = false;
    }
  }

  function deleteDocumentById(id: number) {
    const index = documents.value.findIndex((doc) => doc.id === id);

    if (index === -1) {
      return;
    }

    documents.value.splice(index, 1);
  }

  return {
    documents,
    isLoading,
    error,
    loadDocuments,
    deleteDocumentById,
  }
})
