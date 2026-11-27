<template>
  <!-- Hero -->
  <section class="relative overflow-hidden">
    <div class="absolute inset-0 -z-10 bg-gray-900">
      <img :src="photoUrl('hero-cidade', 1, 1600, 900)" alt="" class="h-full w-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-b from-gray-950/70 via-gray-950/55 to-gray-950/75" />
    </div>
    <div class="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div class="max-w-2xl">
        <span class="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium text-white backdrop-blur">
          <IconBase name="home" :size="14" /> {{ t('home.heroBadge') }}
        </span>
        <h1 class="mt-5 text-4xl font-bold leading-tight text-white sm:text-5xl">{{ t('home.heroTitle') }}</h1>
        <p class="mt-4 text-lg text-gray-200">{{ t('home.heroSubtitle') }}</p>
      </div>
      <div class="mt-8 max-w-5xl">
        <PropertySearchBar />
      </div>
    </div>
  </section>

  <!-- Stats -->
  <section class="border-b border-themed surface-card">
    <div class="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
      <div v-for="s in stats" :key="s.key" class="text-center">
        <p class="text-3xl font-bold text-brand-600 dark:text-brand-400">{{ s.value }}</p>
        <p class="mt-1 text-sm text-muted">{{ t(`home.${s.key}`) }}</p>
      </div>
    </div>
  </section>

  <!-- Featured -->
  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="flex items-end justify-between">
      <div>
        <h2 class="text-2xl font-bold text-heading sm:text-3xl">{{ t('home.featuredTitle') }}</h2>
        <p class="mt-2 text-muted">{{ t('home.featuredSubtitle') }}</p>
      </div>
      <RouterLink to="/imoveis" class="hidden items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 sm:flex">
        {{ t('common.viewAll') }} <IconBase name="arrow-right" :size="16" />
      </RouterLink>
    </div>
    <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <PropertyCard v-for="p in featured" :key="p.id" :property="p" />
    </div>
  </section>

  <!-- Categories -->
  <section class="surface-card border-y border-themed">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="text-center">
        <h2 class="text-2xl font-bold text-heading sm:text-3xl">{{ t('home.categoriesTitle') }}</h2>
        <p class="mt-2 text-muted">{{ t('home.categoriesSubtitle') }}</p>
      </div>
      <div class="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <RouterLink
          v-for="c in CATEGORIES"
          :key="c.type"
          :to="`/imoveis?type=${c.type}`"
          class="group rounded-2xl border border-themed p-6 text-center transition hover:border-brand-300 hover:shadow-theme-md"
        >
          <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 transition group-hover:bg-brand-500 group-hover:text-white dark:bg-brand-500/15">
            <IconBase :name="c.icon" :size="26" />
          </span>
          <p class="mt-4 font-semibold text-heading">{{ t(`types.${c.type}`) }}</p>
          <p class="text-sm text-muted">{{ countByType(c.type) }} {{ t('home.propertiesIn') }}</p>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- Neighborhoods -->
  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="text-center">
      <h2 class="text-2xl font-bold text-heading sm:text-3xl">{{ t('home.neighborhoodsTitle') }}</h2>
      <p class="mt-2 text-muted">{{ t('home.neighborhoodsSubtitle') }}</p>
    </div>
    <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <RouterLink
        v-for="(n, i) in neighborhoods"
        :key="n"
        :to="`/imoveis?q=${encodeURIComponent(n)}`"
        class="group relative h-44 overflow-hidden rounded-2xl bg-gray-900"
      >
        <img :src="photoUrl(`hood-${i}`, 1, 600, 400)" :alt="n" class="h-full w-full object-cover transition group-hover:scale-105" />
        <div class="absolute inset-0 bg-gradient-to-t from-gray-950/80 to-transparent" />
        <div class="absolute bottom-4 left-4">
          <p class="text-lg font-semibold text-white">{{ n }}</p>
          <p class="text-sm text-gray-200">{{ countByHood(n) }} {{ t('home.propertiesIn') }}</p>
        </div>
      </RouterLink>
    </div>
  </section>

  <!-- Testimonials -->
  <section class="surface-card border-y border-themed">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="text-center">
        <h2 class="text-2xl font-bold text-heading sm:text-3xl">{{ t('home.testimonialsTitle') }}</h2>
        <p class="mt-2 text-muted">{{ t('home.testimonialsSubtitle') }}</p>
      </div>
      <div class="mt-8 grid gap-6 lg:grid-cols-3">
        <figure v-for="(id, i) in TESTIMONIALS" :key="id" class="rounded-2xl border border-themed p-6">
          <div class="flex gap-1 text-warning-500">
            <IconBase v-for="s in 5" :key="s" name="star" :size="16" />
          </div>
          <blockquote class="mt-4 text-sm text-body">"{{ t(`testimonials.${id}`) }}"</blockquote>
          <figcaption class="mt-5 flex items-center gap-3">
            <img :src="photoUrl(`client-${i}`, 1, 80, 80)" alt="" class="h-10 w-10 rounded-full object-cover" />
            <div>
              <p class="text-sm font-semibold text-heading">{{ t(`testimonials.${id}Name`) }}</p>
              <p class="text-xs text-muted">{{ t(`testimonials.${id}Role`) }}</p>
            </div>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="relative overflow-hidden rounded-3xl bg-brand-500 px-6 py-14 text-center sm:px-12">
      <div class="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
      <div class="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-white/10" />
      <h2 class="relative text-2xl font-bold text-white sm:text-3xl">{{ t('home.ctaTitle') }}</h2>
      <p class="relative mx-auto mt-3 max-w-xl text-brand-50">{{ t('home.ctaSubtitle') }}</p>
      <RouterLink
        to="/registro"
        class="relative mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-7 text-sm font-semibold text-brand-600 transition hover:bg-brand-50"
      >
        <IconBase name="plus" :size="18" /> {{ t('home.ctaButton') }}
      </RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useReStore } from '@/stores/re'
import { uniqueNeighborhoods } from '@/data/query'
import { photoUrl } from '@/data/mock'
import IconBase from '@/components/ui/IconBase.vue'
import PropertySearchBar from '@/components/re/PropertySearchBar.vue'
import PropertyCard from '@/components/re/PropertyCard.vue'
import type { PropertyType } from '@/data/types'

const CATEGORIES: { type: PropertyType; icon: string }[] = [
  { type: 'casa', icon: 'home' },
  { type: 'apartamento', icon: 'building' },
  { type: 'comercial', icon: 'store' },
  { type: 'terreno', icon: 'map' },
]

const TESTIMONIALS = ['t1', 't2', 't3'] as const

const { t } = useI18n()
usePageTitle()
const re = useReStore()

const featured = computed(() => re.properties.filter((p) => p.featured).slice(0, 6))
const neighborhoods = computed(() => uniqueNeighborhoods(re.properties).slice(0, 6))

function countByType(type: PropertyType) {
  return re.properties.filter((p) => p.type === type).length
}
function countByHood(n: string) {
  return re.properties.filter((p) => p.neighborhood === n).length
}

const stats = [
  { value: '1.200+', key: 'statsProperties' },
  { value: '8.500+', key: 'statsClients' },
  { value: '45', key: 'statsAgents' },
  { value: '60+', key: 'statsNeighborhoods' },
]
</script>
