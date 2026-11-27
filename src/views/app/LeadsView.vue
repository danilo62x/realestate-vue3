<template>
  <PageHeader :title="t('leads.title')" :subtitle="t('leads.subtitle')" />

  <div class="mb-4 flex flex-wrap gap-3">
    <select v-model="statusFilter" :class="selectCls">
      <option value="">{{ t('leads.filters.allStatuses') }}</option>
      <option v-for="s in STATUSES" :key="s" :value="s">{{ t(`leadStatuses.${s}`) }}</option>
    </select>
  </div>

  <DataTable :columns="columns" :data="rows" :page-size="8" />

  <LeadDrawer :lead="selected" @close="selected = null" />
</template>

<script setup lang="ts">
import { computed, h, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ColumnDef } from '@tanstack/vue-table'
import { usePageTitle } from '@/composables/usePageTitle'
import { useReStore } from '@/stores/re'
import { useUiStore } from '@/stores/ui'
import { propertyById } from '@/data/query'
import { formatDate } from '@/lib/format'
import type { Lead, LeadStatus } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import DataTable from '@/components/ui/DataTable.vue'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'
import IconBase from '@/components/ui/IconBase.vue'
import LeadDrawer from '@/components/re/LeadDrawer.vue'

const STATUSES: LeadStatus[] = ['novo', 'contatado', 'qualificado', 'fechado', 'perdido']
const STATUS_COLOR: Record<LeadStatus, 'brand' | 'success' | 'warning' | 'error' | 'gray'> = {
  novo: 'warning',
  contatado: 'brand',
  qualificado: 'success',
  fechado: 'success',
  perdido: 'error',
}

const { t, locale } = useI18n()
usePageTitle(computed(() => t('leads.title')))
const lang = computed(() => locale.value)
const re = useReStore()
const ui = useUiStore()

const statusFilter = ref('')
const selected = ref<Lead | null>(null)

const selectCls = 'h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'

const rows = computed(() => (statusFilter.value ? re.leads.filter((l) => l.status === statusFilter.value) : re.leads))

const columns = computed<ColumnDef<Lead, any>[]>(() => [
  {
    accessorKey: 'name',
    header: t('leads.columns.name'),
    cell: ({ row }) => {
      const l = row.original
      return h(
        'button',
        { type: 'button', class: 'flex items-center gap-3 text-left', onClick: () => (selected.value = l) },
        [
          h(Avatar, { name: l.name, size: 'sm' }),
          h('div', {}, [
            h('p', { class: 'font-medium text-heading hover:text-brand-600' }, l.name),
            h('p', { class: 'text-xs text-muted' }, l.email),
          ]),
        ]
      )
    },
  },
  {
    id: 'property',
    header: t('leads.columns.property'),
    cell: ({ row }) => {
      const prop = propertyById(re.properties, row.original.propertyId)
      return h('span', { class: 'text-muted' }, prop ? prop.title : t('leads.drawer.noProperty'))
    },
  },
  {
    accessorKey: 'source',
    header: t('leads.columns.source'),
    cell: ({ row }) => h('span', { class: 'text-muted' }, t(row.original.source)),
  },
  {
    accessorKey: 'status',
    header: t('leads.columns.status'),
    cell: ({ row }) => h(Badge, { color: STATUS_COLOR[row.original.status] }, () => t(`leadStatuses.${row.original.status}`)),
  },
  {
    accessorKey: 'createdAt',
    header: t('leads.columns.date'),
    cell: ({ row }) => h('span', { class: 'text-muted' }, formatDate(row.original.createdAt, lang.value)),
  },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) =>
      h('div', { class: 'flex justify-end gap-1' }, [
        h(
          'button',
          {
            type: 'button',
            class: 'rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-800',
            'aria-label': t('common.viewDetails'),
            onClick: () => (selected.value = row.original),
          },
          [h(IconBase, { name: 'eye', size: 16 })]
        ),
        h(
          'button',
          {
            type: 'button',
            class: 'rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/10',
            'aria-label': t('common.delete'),
            onClick: () => {
              re.removeLead(row.original.id)
              ui.notifySuccess(t('leads.removed'))
            },
          },
          [h(IconBase, { name: 'trash', size: 16 })]
        ),
      ]),
  },
])
</script>
