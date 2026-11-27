<template>
  <AuthShell :title="t('auth.registerTitle')" :subtitle="t('auth.registerSubtitle')">
    <form class="space-y-5" @submit.prevent="handleSubmit">
      <div>
        <label class="mb-2 block text-sm font-medium text-heading">{{ t('auth.name') }}</label>
        <div class="relative">
          <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><IconBase name="user" :size="18" /></span>
          <input v-model="name" type="text" required placeholder="Seu nome" :class="inputCls" />
        </div>
      </div>
      <div>
        <label class="mb-2 block text-sm font-medium text-heading">{{ t('auth.email') }}</label>
        <div class="relative">
          <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><IconBase name="mail" :size="18" /></span>
          <input v-model="email" type="email" required placeholder="seu@email.com" :class="inputCls" />
        </div>
      </div>
      <div>
        <label class="mb-2 block text-sm font-medium text-heading">{{ t('auth.password') }}</label>
        <div class="relative">
          <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><IconBase name="lock" :size="18" /></span>
          <input v-model="password" type="password" required placeholder="••••••••" :class="inputCls" />
        </div>
      </div>
      <button
        type="submit"
        :disabled="loading"
        class="flex h-11 w-full items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white transition hover:bg-brand-600 focus-ring disabled:opacity-60"
      >
        {{ loading ? t('auth.loggingIn') : t('auth.registerCta') }}
      </button>
    </form>

    <template #footer>
      {{ t('auth.hasAccount') }}
      <RouterLink to="/login" class="font-medium text-brand-500 hover:text-brand-600">{{ t('auth.loginCta') }}</RouterLink>
    </template>
  </AuthShell>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import IconBase from '@/components/ui/IconBase.vue'
import AuthShell from './AuthShell.vue'

const { t } = useI18n()
usePageTitle(computed(() => t('auth.registerTitle')))

const name = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)

const auth = useAuthStore()
const ui = useUiStore()
const router = useRouter()

const inputCls =
  'h-11 w-full rounded-lg border border-themed bg-gray-50 pl-10 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900'

async function handleSubmit() {
  loading.value = true
  const ok = await auth.register(name.value, email.value, password.value)
  loading.value = false
  if (ok) {
    ui.notifySuccess(t('auth.registerSuccess'))
    router.push('/app')
  }
}
</script>
