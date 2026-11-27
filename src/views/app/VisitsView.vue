<template>
  <PageHeader :title="t('visits.title')" :subtitle="t('visits.subtitle')">
    <template #action>
      <div class="flex items-center rounded-lg border border-themed p-1">
        <button
          type="button"
          class="flex h-8 items-center gap-1.5 rounded-md px-3 text-sm font-medium"
          :class="view === 'list' ? 'bg-brand-500 text-white' : 'text-body'"
          @click="view = 'list'"
        >
          <IconBase name="file-text" :size="15" /> {{ t('visits.listView') }}
        </button>
        <button
          type="button"
          class="flex h-8 items-center gap-1.5 rounded-md px-3 text-sm font-medium"
          :class="view === 'calendar' ? 'bg-brand-500 text-white' : 'text-body'"
          @click="view = 'calendar'"
        >
          <IconBase name="calendar" :size="15" /> {{ t('visits.calendarView') }}
        </button>
      </div>
    </template>
  </PageHeader>

  <template v-if="view === 'list'">
    <EmptyState v-if="sortedVisits.length === 0" icon="calendar" :title="t('visits.empty')" />
    <div v-else class="space-y-3">
      <div
        v-for="v in sortedVisits"
        :key="v.id"
        class="surface-card flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center"
      >
        <div class="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
          <span class="text-xs font-medium">{{ new Date(v.datetime).toLocaleDateString(lang, { month: 'short' }) }}</span>
          <span class="text-lg font-bold leading-none">{{ new Date(v.datetime).getDate() }}</span>
        </div>
        <div class="min-w-0 flex-1">
          <p class="truncate font-medium text-heading">{{ propertyById(re.properties, v.propertyId)?.title }}</p>
          <p class="text-sm text-muted">
            {{ t('visits.withLead', { name: leadById(re.leads, v.leadId)?.name }) }} · {{ t('visits.at', { time: formatTime(v.datetime, lang) }) }}
          </p>
        </div>
        <Badge :color="STATUS_COLOR[v.status]" dot>{{ t(`visitStatuses.${v.status}`) }}</Badge>
        <div v-if="v.status === 'agendada' || v.status === 'confirmada'" class="flex gap-2">
          <button
            v-if="v.status === 'agendada'"
            type="button"
            class="rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-600"
            @click="confirm(v.id)"
          >
            {{ t('visits.confirm') }}
          </button>
          <button
            type="button"
            class="rounded-lg border border-themed px-3 py-1.5 text-xs font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="cancel(v.id)"
          >
            {{ t('visits.cancel') }}
          </button>
        </div>
      </div>
    </div>
  </template>

  <div v-else class="grid gap-5 lg:grid-cols-[1fr_360px]">
    <div class="surface-card rounded-2xl border p-5">
      <div class="mb-4 flex items-center justify-between">
        <h3 class="text-base font-semibold text-heading">
          {{ cursor.toLocaleDateString(lang, { month: 'long', year: 'numeric' }) }}
        </h3>
        <div class="flex gap-1">
          <button type="button" class="flex h-8 w-8 items-center justify-center rounded-lg border border-themed text-body" @click="prevMonth">
            <IconBase name="chevron-left" :size="16" />
          </button>
          <button type="button" class="flex h-8 w-8 items-center justify-center rounded-lg border border-themed text-body" @click="nextMonth">
            <IconBase name="chevron-right" :size="16" />
          </button>
        </div>
      </div>
      <div class="grid grid-cols-7 gap-1 text-center text-xs font-medium text-muted">
        <div v-for="w in weekdays" :key="w" class="py-1">{{ w }}</div>
      </div>
      <div class="mt-1 grid grid-cols-7 gap-1">
        <template v-for="(d, i) in cells" :key="i">
          <div v-if="d === null" />
          <button
            v-else
            type="button"
            class="flex aspect-square flex-col items-center justify-center rounded-lg border text-sm transition"
            :class="selectedDay === dayKey(d) ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/15' : 'border-transparent hover:border-themed'"
            @click="selectedDay = dayKey(d)"
          >
            <span class="font-medium" :class="(byDay.get(dayKey(d))?.length ?? 0) ? 'text-heading' : 'text-muted'">{{ d }}</span>
            <span v-if="(byDay.get(dayKey(d))?.length ?? 0) > 0" class="mt-0.5 h-1.5 w-1.5 rounded-full bg-brand-500" />
          </button>
        </template>
      </div>
    </div>

    <div class="surface-card rounded-2xl border p-5">
      <h3 class="text-base font-semibold text-heading">
        {{ selectedDay ? formatDate(selectedDay, lang) : t('visits.upcoming') }}
      </h3>
      <div class="mt-4 space-y-3">
        <p v-if="panelVisits.length === 0" class="text-sm text-muted">{{ t('visits.empty') }}</p>
        <div v-for="v in panelVisits" :key="v.id" class="rounded-xl border border-themed p-3">
          <div class="flex items-center justify-between">
            <p class="text-sm font-medium text-heading line-clamp-1">{{ propertyById(re.properties, v.propertyId)?.title }}</p>
            <Badge :color="STATUS_COLOR[v.status]">{{ t(`visitStatuses.${v.status}`) }}</Badge>
          </div>
          <p class="mt-1 text-xs text-muted">{{ leadById(re.leads, v.leadId)?.name }} · {{ formatTime(v.datetime, lang) }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useReStore } from '@/stores/re'
import { useUiStore } from '@/stores/ui'
import { propertyById, leadById } from '@/data/query'
import { formatDate, formatTime } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import IconBase from '@/components/ui/IconBase.vue'
import Badge from '@/components/ui/Badge.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import type { Visit, VisitStatus } from '@/data/types'

const STATUS_COLOR: Record<VisitStatus, 'brand' | 'success' | 'warning' | 'gray' | 'error'> = {
  agendada: 'warning',
  confirmada: 'brand',
  realizada: 'success',
  cancelada: 'error',
}

function ymd(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const { t, tm, locale } = useI18n()
usePageTitle(computed(() => t('visits.title')))
const lang = computed(() => locale.value)
const re = useReStore()
const ui = useUiStore()

const view = ref<'list' | 'calendar'>('list')
const cursor = ref(new Date(2026, 4, 1)) // May 2026 (mock data month)
const selectedDay = ref<string | null>(null)

const weekdays = computed(() => tm('visits.weekdays') as string[])

const byDay = computed(() => {
  const map = new Map<string, Visit[]>()
  for (const v of re.visits) {
    const key = v.datetime.slice(0, 10)
    const arr = map.get(key) ?? []
    arr.push(v)
    map.set(key, arr)
  }
  return map
})

const sortedVisits = computed(() =>
  [...re.visits].sort((a, b) => +new Date(a.datetime) - +new Date(b.datetime))
)

const cells = computed<(number | null)[]>(() => {
  const year = cursor.value.getFullYear()
  const month = cursor.value.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  return [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]
})

const panelVisits = computed(() => {
  if (selectedDay.value) return byDay.value.get(selectedDay.value) ?? []
  return sortedVisits.value.slice(0, 4)
})

function dayKey(d: number) {
  return ymd(new Date(cursor.value.getFullYear(), cursor.value.getMonth(), d))
}

function prevMonth() {
  cursor.value = new Date(cursor.value.getFullYear(), cursor.value.getMonth() - 1, 1)
}
function nextMonth() {
  cursor.value = new Date(cursor.value.getFullYear(), cursor.value.getMonth() + 1, 1)
}

function confirm(id: number) {
  re.updateVisitStatus(id, 'confirmada')
  ui.notifySuccess(t('visits.confirmed'))
}
function cancel(id: number) {
  re.updateVisitStatus(id, 'cancelada')
  ui.notifySuccess(t('visits.canceled'))
}
</script>
