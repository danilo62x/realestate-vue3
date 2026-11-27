<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="flex items-end justify-between">
      <div>
        <h1 class="text-2xl font-bold text-heading sm:text-3xl">{{ t('favorites.title') }}</h1>
        <p class="mt-1 text-sm text-muted">{{ t('favorites.subtitle') }}</p>
      </div>
      <button
        v-if="saved.length > 0"
        type="button"
        class="flex items-center gap-2 rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
        @click="favorites.clear()"
      >
        <IconBase name="trash" :size="16" /> {{ t('favorites.clear') }}
      </button>
    </div>

    <div v-if="saved.length === 0" class="mt-8">
      <EmptyState icon="heart" :title="t('favorites.empty')" :description="t('favorites.emptyDesc')">
        <template #action>
          <RouterLink to="/imoveis" class="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600">
            {{ t('favorites.browse') }}
          </RouterLink>
        </template>
      </EmptyState>
    </div>
    <div v-else class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <PropertyCard v-for="p in saved" :key="p.id" :property="p" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useReStore } from '@/stores/re'
import { useFavoritesStore } from '@/stores/favorites'
import IconBase from '@/components/ui/IconBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import PropertyCard from '@/components/re/PropertyCard.vue'

const { t } = useI18n()
usePageTitle(computed(() => t('favorites.title')))
const re = useReStore()
const favorites = useFavoritesStore()

const saved = computed(() => re.properties.filter((p) => favorites.slugs.includes(p.slug)))
</script>
