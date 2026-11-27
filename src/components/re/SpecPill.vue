<template>
  <span class="inline-flex items-center gap-1.5 text-sm text-body" :title="label">
    <IconBase :name="icon" :size="16" class="text-muted" />
    <span class="font-medium text-heading">{{ value }}</span>
    <span v-if="label" class="text-muted">{{ label }}</span>
  </span>
</template>

<script setup lang="ts">
import IconBase from '@/components/ui/IconBase.vue'

defineProps<{
  icon: string
  value: string | number
  label?: string
}>()
</script>
