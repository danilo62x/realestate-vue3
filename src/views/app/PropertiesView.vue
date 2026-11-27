<template>
  <PageHeader :title="t('properties.title')" :subtitle="t('properties.subtitle')">
    <template #action>
      <button
        type="button"
        class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
        @click="openCreate"
      >
        <IconBase name="plus" :size="16" /> {{ t('properties.new') }}
      </button>
    </template>
  </PageHeader>

  <div class="mb-4 flex flex-wrap gap-3">
    <select v-model="typeFilter" :class="selectCls">
      <option value="">{{ t('properties.filters.allTypes') }}</option>
      <option v-for="tp in TYPES" :key="tp" :value="tp">{{ t(`types.${tp}`) }}</option>
    </select>
    <select v-model="statusFilter" :class="selectCls">
      <option value="">{{ t('properties.filters.allStatuses') }}</option>
      <option v-for="s in STATUSES" :key="s" :value="s">{{ t(`statuses.${s}`) }}</option>
    </select>
  </div>

  <DataTable :columns="columns" :data="rows" :page-size="8" />

  <PropertyModal :open="modalOpen" :property="editing" @close="modalOpen = false" />
</template>

<script setup lang="ts">
import { computed, h, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ColumnDef } from '@tanstack/vue-table'
import { usePageTitle } from '@/composables/usePageTitle'
import { useReStore } from '@/stores/re'
import { useUiStore } from '@/stores/ui'
import { filterProperties } from '@/data/query'
import { photoUrl } from '@/data/mock'
import type { Property, PropertyType, PropertyStatus } from '@/data/types'
import { formatCurrency } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import DataTable from '@/components/ui/DataTable.vue'
import IconBase from '@/components/ui/IconBase.vue'
import PropertyBadges from '@/components/re/PropertyBadges.vue'
import PropertyModal from '@/components/re/PropertyModal.vue'

const TYPES: PropertyType[] = ['casa', 'apartamento', 'comercial', 'terreno']
const STATUSES: PropertyStatus[] = ['disponivel', 'reservado', 'vendido']

const { t, locale } = useI18n()
usePageTitle(computed(() => t('properties.title')))
const lang = computed(() => locale.value)
const re = useReStore()
const ui = useUiStore()

const typeFilter = ref<PropertyType | ''>('')
const statusFilter = ref('')
const modalOpen = ref(false)
const editing = ref<Property | null>(null)

const selectCls = 'h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'

const rows = computed(() =>
  filterProperties(re.properties, { type: typeFilter.value }).filter((p) =>
    statusFilter.value ? p.status === statusFilter.value : true
  )
)

function openCreate() {
  editing.value = null
  modalOpen.value = true
}
function openEdit(p: Property) {
  editing.value = p
  modalOpen.value = true
}

const columns = computed<ColumnDef<Property, any>[]>(() => [
  {
    accessorKey: 'title',
    header: t('properties.columns.property'),
    cell: ({ row }) => {
      const p = row.original
      return h('div', { class: 'flex items-center gap-3' }, [
        h('img', { src: photoUrl(p.slug, 1, 120, 90), alt: '', class: 'h-11 w-14 shrink-0 rounded-lg object-cover' }),
        h('div', { class: 'min-w-0' }, [
          h('p', { class: 'truncate font-medium text-heading' }, p.title),
          h('p', { class: 'truncate text-xs text-muted' }, `${p.neighborhood}, ${p.city}`),
        ]),
      ])
    },
  },
  {
    accessorKey: 'type',
    header: t('properties.columns.type'),
    cell: ({ row }) => h('span', { class: 'text-muted' }, t(`types.${row.original.type}`)),
  },
  {
    accessorKey: 'purpose',
    header: t('properties.columns.purpose'),
    cell: ({ row }) => h(PropertyBadges, { purpose: row.original.purpose }),
  },
  {
    accessorKey: 'price',
    header: t('properties.columns.price'),
    cell: ({ row }) => h('span', { class: 'font-semibold text-heading' }, formatCurrency(row.original.price, lang.value)),
  },
  {
    accessorKey: 'status',
    header: t('properties.columns.status'),
    cell: ({ row }) => h(PropertyBadges, { status: row.original.status }),
  },
  {
    accessorKey: 'views',
    header: t('properties.columns.views'),
    cell: ({ row }) => h('span', { class: 'text-muted' }, String(row.original.views)),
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
            'aria-label': t('common.edit'),
            onClick: () => openEdit(row.original),
          },
          [h(IconBase, { name: 'edit', size: 16 })]
        ),
        h(
          'button',
          {
            type: 'button',
            class: 'rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/10',
            'aria-label': t('common.delete'),
            onClick: () => {
              re.removeProperty(row.original.id)
              ui.notifySuccess(t('properties.removed'))
            },
          },
          [h(IconBase, { name: 'trash', size: 16 })]
        ),
      ]),
  },
])
</script>
