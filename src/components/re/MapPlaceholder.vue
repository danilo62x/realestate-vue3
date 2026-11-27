<template>
  <div
    class="relative w-full overflow-hidden rounded-2xl border border-themed"
    :style="{ height: `${height}px` }"
    role="img"
    :aria-label="t('detail.location')"
  >
    <!-- faux map background -->
    <div class="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-blue-light-50 dark:from-gray-900 dark:via-gray-dark dark:to-gray-900" />
    <svg class="absolute inset-0 h-full w-full opacity-40 dark:opacity-20" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="re-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="currentColor" stroke-width="1" class="text-gray-300 dark:text-gray-700" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#re-grid)" />
      <!-- faux roads -->
      <path d="M0 70% L100% 55%" stroke="currentColor" stroke-width="6" class="text-gray-200 dark:text-gray-800" fill="none" />
      <path d="M30% 0 L45% 100%" stroke="currentColor" stroke-width="6" class="text-gray-200 dark:text-gray-800" fill="none" />
    </svg>

    <button
      v-for="p in list"
      :key="p.id"
      type="button"
      class="group absolute -translate-x-1/2 -translate-y-full focus:outline-none"
      :style="{ left: `${pinLeft(p)}%`, top: `${pinTop(p)}%` }"
      :title="p.title"
      @click="emit('pinClick', p)"
    >
      <span class="flex flex-col items-center">
        <span class="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-white shadow-theme-md transition group-hover:scale-110">
          <IconBase name="map-pin-house" :size="18" />
        </span>
        <span class="-mt-1 h-2 w-2 rotate-45 bg-brand-500" />
      </span>
    </button>

    <div class="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-white/85 px-2.5 py-1.5 text-xs font-medium text-muted backdrop-blur dark:bg-gray-900/70">
      <IconBase name="map" :size="14" /> {{ t('listings.mapView') }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'
import type { Property } from '@/data/types'

const props = withDefaults(
  defineProps<{
    /** Properties to drop pins for. Positions are derived from lat/lng deterministically. */
    properties?: Property[]
    /** Single-property mode: shows one centered pin with the address. */
    property?: Property
    height?: number
  }>(),
  { height: 360 }
)

const emit = defineEmits<{ (e: 'pinClick', p: Property): void }>()

const { t } = useI18n()

const list = computed<Property[]>(() => (props.property ? [props.property] : props.properties ?? []))

const bounds = computed(() => {
  const lats = list.value.map((p) => p.lat)
  const lngs = list.value.map((p) => p.lng)
  return {
    minLat: Math.min(...lats),
    maxLat: Math.max(...lats),
    minLng: Math.min(...lngs),
    maxLng: Math.max(...lngs),
  }
})

function span(v: number, min: number, max: number) {
  return max === min ? 50 : 8 + ((v - min) / (max - min)) * 84
}

function pinLeft(p: Property) {
  return props.property ? 50 : span(p.lng, bounds.value.minLng, bounds.value.maxLng)
}
function pinTop(p: Property) {
  return props.property ? 45 : span(p.lat, bounds.value.minLat, bounds.value.maxLat)
}
</script>
