<template>
  <section class="relative overflow-hidden border-b border-themed">
    <div class="absolute inset-0 -z-10">
      <img :src="photoUrl('about-hero', 1, 1600, 600)" alt="" class="h-full w-full object-cover" />
      <div class="absolute inset-0 bg-gray-950/65" />
    </div>
    <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold text-white sm:text-4xl">{{ t('about.title') }}</h1>
      <p class="mt-3 max-w-2xl text-lg text-gray-200">{{ t('about.subtitle') }}</p>
    </div>
  </section>

  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-2 lg:items-center">
      <div>
        <h2 class="text-2xl font-bold text-heading">{{ t('about.missionTitle') }}</h2>
        <p class="mt-4 leading-relaxed text-body">{{ t('about.missionText') }}</p>
      </div>
      <img :src="photoUrl('about-mission', 1, 800, 500)" alt="" class="rounded-2xl object-cover" />
    </div>
  </section>

  <section class="surface-card border-y border-themed">
    <div class="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
      <div v-for="s in stats" :key="s.key" class="text-center">
        <p class="text-3xl font-bold text-brand-600 dark:text-brand-400">{{ s.value }}</p>
        <p class="mt-1 text-sm text-muted">{{ t(`about.${s.key}`) }}</p>
      </div>
    </div>
  </section>

  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="text-center">
      <h2 class="text-2xl font-bold text-heading">{{ t('about.valuesTitle') }}</h2>
    </div>
    <div class="mt-8 grid gap-6 lg:grid-cols-3">
      <div v-for="v in VALUES" :key="v.key" class="rounded-2xl border border-themed p-6 text-center">
        <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
          <IconBase :name="v.icon" :size="26" />
        </span>
        <h3 class="mt-4 font-semibold text-heading">{{ t(`about.${v.key}Title`) }}</h3>
        <p class="mt-2 text-sm text-muted">{{ t(`about.${v.key}Text`) }}</p>
      </div>
    </div>
  </section>

  <section class="surface-card border-t border-themed">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="text-center">
        <h2 class="text-2xl font-bold text-heading">{{ t('about.teamTitle') }}</h2>
        <p class="mt-2 text-muted">{{ t('about.teamSubtitle') }}</p>
      </div>
      <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        <div v-for="a in re.agents" :key="a.id" class="rounded-2xl border border-themed p-5 text-center">
          <Avatar :src="a.avatar" :name="a.name" size="xl" />
          <p class="mt-3 font-semibold text-heading">{{ a.name }}</p>
          <p class="text-xs text-muted">{{ t(a.role) }}</p>
          <p class="mt-1 text-xs text-muted">{{ a.creci }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useReStore } from '@/stores/re'
import { photoUrl } from '@/data/mock'
import IconBase from '@/components/ui/IconBase.vue'
import Avatar from '@/components/ui/Avatar.vue'

const VALUES = [
  { icon: 'shield-check', key: 'value1' },
  { icon: 'users', key: 'value2' },
  { icon: 'star', key: 'value3' },
]

const { t } = useI18n()
usePageTitle(computed(() => t('about.title')))
const re = useReStore()

const stats = [
  { value: '15+', key: 'statsYears' },
  { value: '6.300', key: 'statsDeals' },
  { value: '45', key: 'statsAgents' },
  { value: '12', key: 'statsCities' },
]
</script>
