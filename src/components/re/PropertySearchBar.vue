<template>
  <div class="surface-card rounded-2xl border p-4 shadow-theme-lg">
    <div class="grid gap-3 md:grid-cols-[1fr_1fr_1.4fr_1fr_auto]">
      <select v-model="purpose" :class="ctrl" :aria-label="t('search.purpose')">
        <option value="">{{ t('search.anyPurpose') }}</option>
        <option value="venda">{{ t('purposes.venda') }}</option>
        <option value="aluguel">{{ t('purposes.aluguel') }}</option>
      </select>
      <select v-model="type" :class="ctrl" :aria-label="t('search.type')">
        <option value="">{{ t('search.anyType') }}</option>
        <option v-for="tp in TYPES" :key="tp" :value="tp">{{ t(`types.${tp}`) }}</option>
      </select>
      <div class="relative">
        <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <IconBase name="search" :size="18" />
        </span>
        <input
          v-model="city"
          :placeholder="t('search.cityPlaceholder')"
          :class="`${ctrl} pl-10`"
          @keydown.enter="submit"
        />
      </div>
      <select v-model="maxPrice" :class="ctrl" :aria-label="t('search.maxPrice')">
        <option value="">{{ t('search.maxPrice') }}</option>
        <option v-for="v in PRICE_STEPS.slice(1)" :key="v" :value="v">
          {{ t('common.from') }} {{ compact(v) }}
        </option>
      </select>
      <button
        type="button"
        class="flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 text-sm font-medium text-white transition hover:bg-brand-600"
        @click="submit"
      >
        <IconBase name="search" :size="18" /> <span class="hidden sm:inline">{{ t('search.submit') }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'
import type { Purpose, PropertyType } from '@/data/types'

const TYPES: PropertyType[] = ['casa', 'apartamento', 'comercial', 'terreno']
const PRICE_STEPS = [0, 300000, 600000, 1000000, 2000000, 5000000]

const { t } = useI18n()
const router = useRouter()

const purpose = ref<Purpose | ''>('')
const type = ref<PropertyType | ''>('')
const city = ref('')
const maxPrice = ref('')

const ctrl = 'h-12 w-full rounded-xl border border-themed bg-card-bg px-3.5 text-sm text-body focus-ring surface-card'

function compact(v: number) {
  return new Intl.NumberFormat('pt-BR', { notation: 'compact' }).format(v)
}

function submit() {
  const params = new URLSearchParams()
  if (purpose.value) params.set('purpose', purpose.value)
  if (type.value) params.set('type', type.value)
  if (city.value.trim()) params.set('q', city.value.trim())
  if (maxPrice.value) params.set('maxPrice', String(maxPrice.value))
  router.push(`/imoveis?${params.toString()}`)
}
</script>
