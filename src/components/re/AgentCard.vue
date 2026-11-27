<template>
  <div class="surface-card rounded-2xl border p-5">
    <p class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t('detail.agent') }}</p>
    <div class="mt-3 flex items-center gap-3">
      <Avatar :src="agent.avatar" :name="agent.name" size="lg" />
      <div>
        <p class="text-base font-semibold text-heading">{{ agent.name }}</p>
        <p class="text-sm text-muted">{{ t(agent.role) }}</p>
        <p class="mt-0.5 text-xs text-muted">{{ agent.creci }}</p>
      </div>
    </div>
    <div class="mt-4 grid grid-cols-2 gap-2">
      <a
        :href="`tel:${agent.phone}`"
        class="flex h-10 items-center justify-center gap-2 rounded-lg border border-themed text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
      >
        <IconBase name="phone" :size="16" /> {{ t('detail.callAgent') }}
      </a>
      <a
        :href="`mailto:${agent.email}`"
        class="flex h-10 items-center justify-center gap-2 rounded-lg border border-themed text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
      >
        <IconBase name="mail" :size="16" /> {{ t('detail.emailAgent') }}
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Agent } from '@/data/types'
import Avatar from '@/components/ui/Avatar.vue'
import IconBase from '@/components/ui/IconBase.vue'

defineProps<{ agent: Agent }>()

const { t } = useI18n()
</script>
