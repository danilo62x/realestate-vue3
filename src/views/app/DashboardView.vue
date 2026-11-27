<template>
  <PageHeader :title="t('dashboard.title')" :subtitle="t('dashboard.welcome', { name: user?.name ?? '' })" />

  <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
    <StatsCard :title="t('dashboard.kpis.activeProperties')" :value="m.activeProperties" icon="building" accent="brand" trend="up" trend-value="6%" />
    <StatsCard :title="t('dashboard.kpis.newLeads')" :value="m.newLeads" icon="users" accent="info" trend="up" trend-value="14%" />
    <StatsCard :title="t('dashboard.kpis.scheduledVisits')" :value="m.scheduledVisits" icon="calendar" accent="warning" />
    <StatsCard :title="t('dashboard.kpis.totalViews')" :value="formatCompact(m.totalViews, lang)" icon="eye" accent="success" trend="up" trend-value="9%" />
  </div>

  <div class="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
    <div class="surface-card rounded-2xl border p-5">
      <h3 class="text-base font-semibold text-heading">{{ t('dashboard.byTypeTitle') }}</h3>
      <div class="mt-4">
        <ApexChart type="donut" :height="290" :series="[byType.casa, byType.apartamento, byType.comercial, byType.terreno]" :options="typeDonut" />
      </div>
    </div>

    <div class="surface-card rounded-2xl border p-5">
      <h3 class="text-base font-semibold text-heading">{{ t('dashboard.byStatusTitle') }}</h3>
      <div class="mt-4">
        <ApexChart
          type="bar"
          :height="290"
          :series="[{ name: t('properties.columns.status'), data: [byStatus.disponivel, byStatus.reservado, byStatus.vendido] }]"
          :options="statusBar"
        />
      </div>
    </div>

    <div class="surface-card rounded-2xl border p-5">
      <h3 class="text-base font-semibold text-heading">{{ t('dashboard.trendTitle') }}</h3>
      <div class="mt-4">
        <ApexChart
          type="area"
          :height="290"
          :series="[
            { name: t('dashboard.legendVisits'), data: VISITS_LEADS_SERIES.visits },
            { name: t('dashboard.legendLeads'), data: VISITS_LEADS_SERIES.leads },
          ]"
          :options="trendOptions"
        />
      </div>
    </div>
  </div>

  <div class="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
    <!-- Recent leads -->
    <div class="surface-card rounded-2xl border p-5 xl:col-span-2">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.recentLeads') }}</h3>
        <RouterLink to="/app/leads" class="text-sm font-medium text-brand-600 hover:text-brand-700">{{ t('common.viewAll') }}</RouterLink>
      </div>
      <p v-if="recentLeads.length === 0" class="mt-6 text-center text-sm text-muted">{{ t('dashboard.noLeads') }}</p>
      <ul v-else class="mt-4 divide-y divide-themed">
        <li v-for="l in recentLeads" :key="l.id" class="flex items-center gap-3 py-3">
          <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500 dark:bg-brand-500/15">
            <IconBase name="user" :size="16" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium text-heading">{{ l.name }}</p>
            <p class="truncate text-xs text-muted">{{ propertyById(re.properties, l.propertyId)?.title ?? t('leads.drawer.noProperty') }}</p>
          </div>
          <Badge :color="l.status === 'novo' ? 'warning' : l.status === 'fechado' ? 'success' : 'gray'">{{ t(`leadStatuses.${l.status}`) }}</Badge>
          <span class="hidden text-xs text-muted sm:block">{{ fromNow(l.createdAt, lang) }}</span>
        </li>
      </ul>
    </div>

    <!-- Upcoming visits -->
    <div class="surface-card rounded-2xl border p-5">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.upcomingVisits') }}</h3>
        <RouterLink to="/app/visitas" class="text-sm font-medium text-brand-600 hover:text-brand-700">{{ t('common.viewAll') }}</RouterLink>
      </div>
      <p v-if="upcomingVisits.length === 0" class="mt-6 text-center text-sm text-muted">{{ t('dashboard.noVisits') }}</p>
      <ul v-else class="mt-4 space-y-3">
        <li v-for="v in upcomingVisits" :key="v.id" class="rounded-xl border border-themed p-3">
          <p class="text-sm font-medium text-heading line-clamp-1">{{ propertyById(re.properties, v.propertyId)?.title }}</p>
          <p class="mt-0.5 text-xs text-muted">{{ leadById(re.leads, v.leadId)?.name }} · {{ formatDateTime(v.datetime, lang) }}</p>
        </li>
      </ul>
    </div>
  </div>

  <!-- Featured -->
  <div class="mt-5 surface-card rounded-2xl border p-5">
    <div class="flex items-center justify-between">
      <h3 class="text-base font-semibold text-heading">{{ t('dashboard.featuredProperties') }}</h3>
      <RouterLink to="/app/imoveis" class="text-sm font-medium text-brand-600 hover:text-brand-700">{{ t('common.viewAll') }}</RouterLink>
    </div>
    <div class="mt-4 grid gap-4 sm:grid-cols-3">
      <RouterLink
        v-for="p in featured"
        :key="p.id"
        :to="`/imovel/${p.slug}`"
        class="group flex gap-3 rounded-xl border border-themed p-3 transition hover:border-brand-300"
      >
        <img :src="photoUrl(p.slug, 1, 160, 120)" :alt="p.title" class="h-16 w-20 shrink-0 rounded-lg object-cover" />
        <div class="min-w-0">
          <p class="truncate text-sm font-medium text-heading group-hover:text-brand-600">{{ p.title }}</p>
          <p class="text-sm font-semibold text-brand-600 dark:text-brand-400">{{ formatCurrency(p.price, lang) }}</p>
          <div class="mt-1"><PropertyBadges :status="p.status" /></div>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useReStore } from '@/stores/re'
import { VISITS_LEADS_SERIES, photoUrl } from '@/data/mock'
import { computeMetrics, countByType, countByStatus, propertyById, leadById } from '@/data/query'
import { formatCompact, formatCurrency, formatDateTime, fromNow } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import StatsCard from '@/components/ui/StatsCard.vue'
import ApexChart from '@/components/ui/ApexChart.vue'
import IconBase from '@/components/ui/IconBase.vue'
import Badge from '@/components/ui/Badge.vue'
import PropertyBadges from '@/components/re/PropertyBadges.vue'

const { t, locale } = useI18n()
usePageTitle(computed(() => t('dashboard.title')))
const lang = computed(() => locale.value)
const auth = useAuthStore()
const re = useReStore()

const user = computed(() => auth.user)

const m = computed(() => computeMetrics(re.properties, re.leads, re.visits))
const byType = computed(() => countByType(re.properties))
const byStatus = computed(() => countByStatus(re.properties))

const recentLeads = computed(() =>
  [...re.leads].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 5)
)
const upcomingVisits = computed(() =>
  [...re.visits]
    .filter((v) => v.status === 'agendada' || v.status === 'confirmada')
    .sort((a, b) => +new Date(a.datetime) - +new Date(b.datetime))
    .slice(0, 4)
)
const featured = computed(() => re.properties.filter((p) => p.featured).slice(0, 3))

const typeDonut = computed<ApexOptions>(() => ({
  labels: [t('types.casa'), t('types.apartamento'), t('types.comercial'), t('types.terreno')],
  legend: { position: 'bottom' },
  colors: ['#465fff', '#12b76a', '#f79009', '#0ba5ec'],
  dataLabels: { enabled: true },
  plotOptions: { pie: { donut: { size: '62%' } } },
}))

const statusBar = computed<ApexOptions>(() => ({
  chart: { type: 'bar' },
  plotOptions: { bar: { horizontal: true, borderRadius: 4, distributed: true, barHeight: '55%' } },
  xaxis: { categories: [t('statuses.disponivel'), t('statuses.reservado'), t('statuses.vendido')] },
  colors: ['#12b76a', '#f79009', '#98a2b3'],
  legend: { show: false },
  dataLabels: { enabled: true },
}))

const trendOptions = computed<ApexOptions>(() => ({
  chart: { type: 'area' },
  xaxis: { categories: VISITS_LEADS_SERIES.categories },
  fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
  legend: { show: true, position: 'top' },
  colors: ['#465fff', '#12b76a'],
}))
</script>
