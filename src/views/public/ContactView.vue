<template>
  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="text-center">
      <h1 class="text-2xl font-bold text-heading sm:text-3xl">{{ t('contact.title') }}</h1>
      <p class="mt-2 text-muted">{{ t('contact.subtitle') }}</p>
    </div>

    <div class="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
      <div class="space-y-6">
        <div class="surface-card rounded-2xl border p-6">
          <h2 class="text-lg font-semibold text-heading">{{ t('contact.infoTitle') }}</h2>
          <ul class="mt-5 space-y-4">
            <li v-for="i in INFO" :key="i.key" class="flex items-start gap-3">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase :name="i.icon" :size="18" />
              </span>
              <div>
                <p class="text-sm font-medium text-heading">{{ t(`contact.${i.key}`) }}</p>
                <p class="text-sm text-muted">{{ t(`contact.${i.key}Value`) }}</p>
              </div>
            </li>
          </ul>
        </div>
        <MapPlaceholder :property="PROPERTIES[0]" :height="260" />
      </div>

      <div class="surface-card rounded-2xl border p-6">
        <h2 class="text-lg font-semibold text-heading">{{ t('contact.formTitle') }}</h2>
        <div class="mt-5">
          <ContactAgentForm />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import IconBase from '@/components/ui/IconBase.vue'
import ContactAgentForm from '@/components/re/ContactAgentForm.vue'
import MapPlaceholder from '@/components/re/MapPlaceholder.vue'
import { PROPERTIES } from '@/data/mock'

const INFO = [
  { icon: 'map-pin', key: 'address' },
  { icon: 'phone', key: 'phone' },
  { icon: 'mail', key: 'email' },
  { icon: 'clock', key: 'hours' },
]

const { t } = useI18n()
usePageTitle(computed(() => t('contact.title')))
</script>
