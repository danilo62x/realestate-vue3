<template>
  <Badge v-if="purpose" :color="purpose === 'venda' ? 'brand' : 'success'" variant="solid">
    {{ t(purpose === 'venda' ? 'purposes.forSale' : 'purposes.forRent') }}
  </Badge>
  <Badge v-else-if="status" :color="STATUS_COLOR[status]" dot>
    {{ t(`statuses.${status}`) }}
  </Badge>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Badge from '@/components/ui/Badge.vue'
import type { Purpose, PropertyStatus } from '@/data/types'

defineProps<{
  purpose?: Purpose
  status?: PropertyStatus
}>()

const { t } = useI18n()

const STATUS_COLOR: Record<PropertyStatus, 'success' | 'warning' | 'gray'> = {
  disponivel: 'success',
  reservado: 'warning',
  vendido: 'gray',
}
</script>
