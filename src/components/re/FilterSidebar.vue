<template>
  <div class="surface-card rounded-2xl border p-5">
    <div class="mb-4 flex items-center justify-between">
      <h3 class="flex items-center gap-2 text-base font-semibold text-heading">
        <IconBase name="sliders" :size="18" /> {{ t('listings.filters') }}
      </h3>
      <button type="button" class="text-xs font-medium text-brand-600 hover:text-brand-700" @click="emit('clear')">
        {{ t('listings.clearFilters') }}
      </button>
    </div>

    <div class="space-y-5">
      <div>
        <span :class="labelCls">{{ t('filterLabels.purpose') }}</span>
        <div class="flex gap-1.5">
          <button
            v-for="p in (['', 'venda', 'aluguel'] as (Purpose | '')[])"
            :key="p || 'all'"
            type="button"
            class="flex h-9 flex-1 items-center justify-center rounded-lg border text-sm font-medium transition"
            :class="(filters.purpose ?? '') === p ? 'border-brand-500 bg-brand-500 text-white' : 'border-themed text-body hover:border-brand-300'"
            @click="emit('change', { purpose: p })"
          >
            {{ p === '' ? t('listings.any') : t(`purposes.${p}`) }}
          </button>
        </div>
      </div>

      <div>
        <label :class="labelCls">{{ t('filterLabels.type') }}</label>
        <select
          :class="ctrl"
          :value="filters.type ?? ''"
          @change="emit('change', { type: ($event.target as HTMLSelectElement).value as PropertyType | '' })"
        >
          <option value="">{{ t('listings.any') }}</option>
          <option v-for="tp in TYPES" :key="tp" :value="tp">{{ t(`types.${tp}`) }}</option>
        </select>
      </div>

      <div>
        <label :class="labelCls">{{ t('filterLabels.neighborhood') }}</label>
        <select
          :class="ctrl"
          :value="filters.neighborhood ?? ''"
          @change="emit('change', { neighborhood: ($event.target as HTMLSelectElement).value })"
        >
          <option value="">{{ t('listings.any') }}</option>
          <option v-for="n in neighborhoods" :key="n" :value="n">{{ n }}</option>
        </select>
      </div>

      <div>
        <span :class="labelCls">{{ t('filterLabels.price') }}</span>
        <div class="flex items-center gap-2">
          <input
            type="number"
            :min="0"
            :placeholder="t('search.minPrice')"
            :value="filters.minPrice ?? ''"
            :class="ctrl"
            @input="emit('change', { minPrice: numVal($event) })"
          />
          <span class="text-muted">–</span>
          <input
            type="number"
            :min="0"
            :placeholder="t('search.maxPrice')"
            :value="filters.maxPrice ?? ''"
            :class="ctrl"
            @input="emit('change', { maxPrice: numVal($event) })"
          />
        </div>
      </div>

      <div>
        <span :class="labelCls">{{ t('filterLabels.bedrooms') }}</span>
        <div class="flex gap-1.5">
          <button
            v-for="n in ROOM_OPTIONS"
            :key="n"
            type="button"
            class="flex h-9 flex-1 items-center justify-center rounded-lg border text-sm font-medium transition"
            :class="filters.bedrooms === n ? 'border-brand-500 bg-brand-500 text-white' : 'border-themed text-body hover:border-brand-300'"
            @click="emit('change', { bedrooms: filters.bedrooms === n ? undefined : n })"
          >
            {{ n }}+
          </button>
        </div>
      </div>
      <div>
        <span :class="labelCls">{{ t('filterLabels.bathrooms') }}</span>
        <div class="flex gap-1.5">
          <button
            v-for="n in ROOM_OPTIONS"
            :key="n"
            type="button"
            class="flex h-9 flex-1 items-center justify-center rounded-lg border text-sm font-medium transition"
            :class="filters.bathrooms === n ? 'border-brand-500 bg-brand-500 text-white' : 'border-themed text-body hover:border-brand-300'"
            @click="emit('change', { bathrooms: filters.bathrooms === n ? undefined : n })"
          >
            {{ n }}+
          </button>
        </div>
      </div>
      <div>
        <span :class="labelCls">{{ t('filterLabels.parking') }}</span>
        <div class="flex gap-1.5">
          <button
            v-for="n in ROOM_OPTIONS"
            :key="n"
            type="button"
            class="flex h-9 flex-1 items-center justify-center rounded-lg border text-sm font-medium transition"
            :class="filters.parking === n ? 'border-brand-500 bg-brand-500 text-white' : 'border-themed text-body hover:border-brand-300'"
            @click="emit('change', { parking: filters.parking === n ? undefined : n })"
          >
            {{ n }}+
          </button>
        </div>
      </div>

      <div>
        <label :class="labelCls">{{ t('filterLabels.area') }}</label>
        <input
          type="number"
          :min="0"
          placeholder="m²"
          :value="filters.minArea ?? ''"
          :class="ctrl"
          @input="emit('change', { minArea: numVal($event) })"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'
import type { PropertyFilters } from '@/data/query'
import type { Purpose, PropertyType } from '@/data/types'

defineProps<{
  filters: PropertyFilters
  neighborhoods: string[]
}>()

const emit = defineEmits<{
  (e: 'change', patch: Partial<PropertyFilters>): void
  (e: 'clear'): void
}>()

const TYPES: PropertyType[] = ['casa', 'apartamento', 'comercial', 'terreno']
const ROOM_OPTIONS = [1, 2, 3, 4]

const { t } = useI18n()

const labelCls = 'mb-2 block text-sm font-semibold text-heading'
const ctrl = 'h-10 w-full rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'

function numVal(e: Event): number | undefined {
  const v = (e.target as HTMLInputElement).value
  return v ? Number(v) : undefined
}
</script>
