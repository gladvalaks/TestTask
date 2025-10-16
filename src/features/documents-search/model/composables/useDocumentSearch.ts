import { ref, watch } from 'vue'
import { Model } from '@/entities/document'
import { debounce } from '@/shared/lib/debounce'

export function useDocumentSearch() {
  const store = Model.Store.useDocumentStore()
  const query = ref('')

  const debouncedSearch = debounce((value: string) => {
    store.loadDocuments(value)
  }, 500)

  watch(query, (newValue) => {
    debouncedSearch(newValue)
  })

  return {
    query,
    store,
  }
}
