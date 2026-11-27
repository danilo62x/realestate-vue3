<template>
  <AuthShell :title="t('auth.forgotTitle')" :subtitle="t('auth.forgotSubtitle')">
    <div v-if="sent" class="flex flex-col items-center py-4 text-center">
      <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-success-50 text-success-500 dark:bg-success-500/15">
        <IconBase name="check-circle" :size="28" />
      </span>
      <p class="mt-4 text-sm text-body">{{ t('auth.resetSent') }}</p>
    </div>
    <form v-else class="space-y-5" @submit.prevent="handleSubmit">
      <div>
        <label class="mb-2 block text-sm font-medium text-heading">{{ t('auth.email') }}</label>
        <div class="relative">
          <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><IconBase name="mail" :size="18" /></span>
          <input
            v-model="email"
            type="email"
            required
            placeholder="seu@email.com"
            class="h-11 w-full rounded-lg border border-themed bg-gray-50 pl-10 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
          />
        </div>
      </div>
      <button type="submit" class="flex h-11 w-full items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white transition hover:bg-brand-600 focus-ring">
        {{ t('auth.sendLink') }}
      </button>
    </form>

    <template #footer>
      <RouterLink to="/login" class="font-medium text-brand-500 hover:text-brand-600">← {{ t('auth.backToLogin') }}</RouterLink>
    </template>
  </AuthShell>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useUiStore } from '@/stores/ui'
import IconBase from '@/components/ui/IconBase.vue'
import AuthShell from './AuthShell.vue'

const { t } = useI18n()
usePageTitle(computed(() => t('auth.forgotTitle')))

const email = ref('')
const sent = ref(false)
const ui = useUiStore()

function handleSubmit() {
  sent.value = true
  ui.notifySuccess(t('auth.resetSent'))
}
</script>
