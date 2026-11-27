<template>
  <p v-if="amenities.length === 0" class="text-sm text-muted">—</p>
  <ul v-else class="grid grid-cols-2 gap-3 sm:grid-cols-3">
    <li v-for="a in amenities" :key="a" class="flex items-center gap-2.5 text-sm text-body">
      <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15">
        <IconBase :name="AMENITY_ICON[a] ?? 'check'" :size="16" />
      </span>
      {{ t(`amenities.${a}`) }}
    </li>
  </ul>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'

defineProps<{ amenities: string[] }>()

const { t } = useI18n()

const AMENITY_ICON: Record<string, string> = {
  pool: 'globe',
  gym: 'activity',
  garden: 'globe',
  balcony: 'home',
  barbecue: 'zap',
  furnished: 'package',
  security: 'shield-check',
  elevator: 'chevron-down',
  petFriendly: 'heart',
  playground: 'star',
  concierge: 'user',
  solar: 'sun',
  acClimate: 'refresh-cw',
  laundry: 'refresh-cw',
}
</script>
