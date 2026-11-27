import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useFavoritesStore = defineStore(
  're-favorites',
  () => {
    /** saved property slugs */
    const slugs = ref<string[]>([])

    function isFavorite(slug: string): boolean {
      return slugs.value.includes(slug)
    }

    function toggle(slug: string) {
      slugs.value = slugs.value.includes(slug)
        ? slugs.value.filter((s) => s !== slug)
        : [...slugs.value, slug]
    }

    function clear() {
      slugs.value = []
    }

    return { slugs, isFavorite, toggle, clear }
  },
  {
    persist: {
      key: 're-favorites',
      pick: ['slugs'],
    },
  }
)
