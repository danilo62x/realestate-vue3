<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <h1 class="text-2xl font-bold text-heading sm:text-3xl">{{ t('listings.title') }}</h1>
    <p class="mt-1 text-sm text-muted">
      {{ t('listings.resultsCount', { count: filtered.length }, filtered.length) }}
    </p>

    <div class="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
      <!-- Sidebar (desktop) -->
      <aside class="hidden lg:block">
        <FilterSidebar :filters="filters" :neighborhoods="neighborhoods" @change="patch" @clear="clear" />
      </aside>

      <div>
        <!-- Toolbar -->
        <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            class="flex h-10 items-center gap-2 rounded-lg border border-themed px-4 text-sm font-medium text-body lg:hidden"
            @click="mobileFilters = true"
          >
            <IconBase name="sliders" :size="16" /> {{ t('listings.filters') }}
          </button>

          <div class="ml-auto flex items-center gap-2">
            <div class="flex items-center rounded-lg border border-themed p-1">
              <button
                type="button"
                class="flex h-8 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition"
                :class="view === 'grid' ? 'bg-brand-500 text-white' : 'text-body'"
                @click="view = 'grid'"
              >
                <IconBase name="grid" :size="15" /> <span class="hidden sm:inline">{{ t('listings.gridView') }}</span>
              </button>
              <button
                type="button"
                class="flex h-8 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition"
                :class="view === 'map' ? 'bg-brand-500 text-white' : 'text-body'"
                @click="view = 'map'"
              >
                <IconBase name="map" :size="15" /> <span class="hidden sm:inline">{{ t('listings.mapView') }}</span>
              </button>
            </div>
            <select
              v-model="sort"
              class="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card"
              :aria-label="t('listings.sortBy')"
            >
              <option v-for="s in SORTS" :key="s.key" :value="s.key">{{ t(s.labelKey) }}</option>
            </select>
          </div>
        </div>

        <EmptyState v-if="filtered.length === 0" icon="building" :title="t('listings.empty')">
          <template #action>
            <button type="button" class="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600" @click="clear">
              {{ t('listings.clearFilters') }}
            </button>
          </template>
        </EmptyState>

        <MapPlaceholder
          v-else-if="view === 'map'"
          :properties="filtered"
          :height="560"
          @pin-click="(p) => router.push(`/imovel/${p.slug}`)"
        />

        <template v-else>
          <div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <PropertyCard v-for="p in paged.items" :key="p.id" :property="p" />
          </div>

          <div v-if="paged.pageCount > 1" class="mt-8 flex items-center justify-center gap-1">
            <button
              type="button"
              :disabled="paged.page === 1"
              class="flex h-10 w-10 items-center justify-center rounded-lg border border-themed text-body disabled:opacity-40"
              @click="page--"
            >
              <IconBase name="chevron-left" :size="16" />
            </button>
            <button
              v-for="i in paged.pageCount"
              :key="i"
              type="button"
              class="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium transition"
              :class="paged.page === i ? 'bg-brand-500 text-white' : 'border border-themed text-body hover:border-brand-300'"
              @click="page = i"
            >
              {{ i }}
            </button>
            <button
              type="button"
              :disabled="paged.page === paged.pageCount"
              class="flex h-10 w-10 items-center justify-center rounded-lg border border-themed text-body disabled:opacity-40"
              @click="page++"
            >
              <IconBase name="chevron-right" :size="16" />
            </button>
          </div>
        </template>
      </div>
    </div>

    <!-- Mobile filter drawer -->
    <div v-if="mobileFilters" class="fixed inset-0 z-[80] flex lg:hidden" @click.self="mobileFilters = false">
      <div class="absolute inset-0 bg-gray-900/50" />
      <div class="relative ml-auto h-full w-full max-w-xs overflow-y-auto p-4" :style="{ backgroundColor: 'var(--tx-body-bg)' }">
        <div class="mb-3 flex justify-end">
          <button type="button" class="text-muted" @click="mobileFilters = false"><IconBase name="x" :size="22" /></button>
        </div>
        <FilterSidebar :filters="filters" :neighborhoods="neighborhoods" @change="patch" @clear="clear" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useReStore } from '@/stores/re'
import {
  filterProperties,
  sortProperties,
  paginate,
  uniqueNeighborhoods,
  type PropertyFilters,
  type SortKey,
} from '@/data/query'
import IconBase from '@/components/ui/IconBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import PropertyCard from '@/components/re/PropertyCard.vue'
import FilterSidebar from '@/components/re/FilterSidebar.vue'
import MapPlaceholder from '@/components/re/MapPlaceholder.vue'
import type { Purpose, PropertyType } from '@/data/types'

const PAGE_SIZE = 9
const SORTS: { key: SortKey; labelKey: string }[] = [
  { key: 'relevance', labelKey: 'sort.relevance' },
  { key: 'price-asc', labelKey: 'sort.priceAsc' },
  { key: 'price-desc', labelKey: 'sort.priceDesc' },
  { key: 'area-desc', labelKey: 'sort.areaDesc' },
  { key: 'recent', labelKey: 'sort.recent' },
]

const { t } = useI18n()
usePageTitle(computed(() => t('listings.title')))
const route = useRoute()
const router = useRouter()
const re = useReStore()

const filters = ref<PropertyFilters>({
  query: (route.query.q as string) ?? undefined,
  purpose: ((route.query.purpose as Purpose) ?? '') as Purpose | '',
  type: ((route.query.type as PropertyType) ?? '') as PropertyType | '',
  maxPrice: route.query.maxPrice ? Number(route.query.maxPrice) : undefined,
})
const sort = ref<SortKey>('relevance')
const view = ref<'grid' | 'map'>('grid')
const page = ref(1)
const mobileFilters = ref(false)

const neighborhoods = computed(() => uniqueNeighborhoods(re.properties))
const filtered = computed(() => sortProperties(filterProperties(re.properties, filters.value), sort.value))
const paged = computed(() => paginate(filtered.value, page.value, PAGE_SIZE))

function patch(p: Partial<PropertyFilters>) {
  filters.value = { ...filters.value, ...p }
  page.value = 1
}
function clear() {
  filters.value = {}
  page.value = 1
}
</script>
