<template>
  <article class="surface-card group overflow-hidden rounded-2xl border transition hover:shadow-theme-md">
    <div class="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800">
      <RouterLink :to="`/imovel/${p.slug}`">
        <img
          :src="photoUrl(p.slug, 1, 600, 450)"
          :alt="p.title"
          loading="lazy"
          class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </RouterLink>
      <div class="absolute left-3 top-3 flex flex-wrap gap-2">
        <PropertyBadges :purpose="p.purpose" />
        <span
          v-if="p.featured"
          class="inline-flex items-center gap-1 rounded-full bg-warning-500 px-2.5 py-1 text-xs font-medium text-white"
        >
          <IconBase name="star" :size="12" /> {{ t('home.featuredTitle').split(' ')[0] }}
        </span>
      </div>
      <button
        type="button"
        :aria-label="isFav ? t('card.unfavorite') : t('card.favorite')"
        class="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition"
        :class="isFav ? 'bg-error-500 text-white' : 'bg-white/85 text-gray-700 hover:text-error-500 dark:bg-gray-900/70 dark:text-gray-200'"
        @click="favorites.toggle(p.slug)"
      >
        <IconBase :name="isFav ? 'heart-filled' : 'heart'" :size="18" />
      </button>
    </div>

    <div class="p-4">
      <div class="flex items-start justify-between gap-2">
        <p class="text-lg font-bold text-heading">
          {{ formatCurrency(p.price, lang) }}
          <span v-if="p.purpose === 'aluguel'" class="text-sm font-normal text-muted">{{ t('common.perMonth') }}</span>
        </p>
        <span class="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-muted dark:bg-gray-800">
          {{ t(`types.${p.type}`) }}
        </span>
      </div>

      <RouterLink :to="`/imovel/${p.slug}`" class="mt-1 block">
        <h3 class="line-clamp-1 text-base font-semibold text-heading transition group-hover:text-brand-600">{{ p.title }}</h3>
      </RouterLink>
      <p class="mt-1 flex items-center gap-1 text-sm text-muted">
        <IconBase name="map-pin" :size="14" />
        <span class="line-clamp-1">{{ p.neighborhood }}, {{ p.city }}</span>
      </p>

      <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-themed pt-3">
        <SpecPill v-if="p.type !== 'terreno' && p.type !== 'comercial'" icon="bed" :value="p.bedrooms" />
        <SpecPill v-if="p.type !== 'terreno'" icon="bath" :value="p.bathrooms" />
        <SpecPill v-if="p.parking > 0" icon="car" :value="p.parking" />
        <SpecPill icon="ruler" :value="`${p.area} m²`" />
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useFavoritesStore } from '@/stores/favorites'
import { photoUrl } from '@/data/mock'
import type { Property } from '@/data/types'
import { formatCurrency } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import SpecPill from './SpecPill.vue'
import PropertyBadges from './PropertyBadges.vue'

const props = defineProps<{ property: Property }>()
const p = computed(() => props.property)

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
const favorites = useFavoritesStore()
const isFav = computed(() => favorites.slugs.includes(props.property.slug))
</script>
