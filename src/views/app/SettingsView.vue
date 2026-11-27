<template>
  <PageHeader :title="t('settings.title')" :subtitle="t('settings.subtitle')" />
  <div class="surface-card rounded-2xl border p-6">
    <Tabs v-model="tab" :tabs="tabItems">
      <!-- Profile -->
      <template #tab-0>
        <Form :initial-values="profileValues" @submit="onProfileSubmit" class="max-w-xl space-y-4">
          <div class="flex items-center gap-4">
            <Avatar :name="user?.name" size="lg" />
            <button type="button" class="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">
              {{ t('settings.profile.changePhoto') }}
            </button>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <FormField name="name" :label="t('settings.profile.name')" />
            <FormField name="email" :label="t('settings.profile.email')" type="email" />
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <FormField name="role" :label="t('settings.profile.role')" />
            <FormField name="creci" :label="t('settings.profile.creci')" />
          </div>
          <FormField name="phone" :label="t('settings.profile.phone')" />
          <button type="submit" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
            {{ t('settings.profile.save') }}
          </button>
        </Form>
      </template>

      <!-- Account -->
      <template #tab-1>
        <Form :initial-values="{ current: '', next: '', confirm: '' }" @submit="onAccountSubmit" class="max-w-xl space-y-4">
          <FormField name="current" :label="t('settings.account.current')" type="password" />
          <div class="grid gap-4 sm:grid-cols-2">
            <FormField name="next" :label="t('settings.account.new')" type="password" />
            <FormField name="confirm" :label="t('settings.account.confirm')" type="password" />
          </div>
          <button type="submit" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
            {{ t('settings.account.update') }}
          </button>
          <div class="mt-6 rounded-xl border border-error-200 p-5 dark:border-error-500/30">
            <h4 class="text-sm font-semibold text-error-600">{{ t('settings.account.dangerTitle') }}</h4>
            <p class="mt-1 text-sm text-muted">{{ t('settings.account.dangerDesc') }}</p>
            <button type="button" class="mt-3 rounded-lg border border-error-300 px-4 py-2 text-sm font-medium text-error-600 hover:bg-error-50 dark:hover:bg-error-500/10">
              {{ t('settings.account.deleteAccount') }}
            </button>
          </div>
        </Form>
      </template>

      <!-- Team -->
      <template #tab-2>
        <div>
          <ul class="divide-y divide-themed">
            <li v-for="(a, i) in re.agents" :key="a.id" class="flex items-center gap-3 py-3">
              <Avatar :src="a.avatar" :name="a.name" size="sm" />
              <div class="flex-1">
                <p class="text-sm font-medium text-heading">{{ a.name }}</p>
                <p class="text-xs text-muted">{{ a.email }}</p>
              </div>
              <Badge :color="i === 0 ? 'brand' : 'gray'">{{ i === 0 ? t('settings.team.admin') : t('settings.team.member') }}</Badge>
            </li>
          </ul>
          <button type="button" class="mt-4 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
            {{ t('settings.team.invite') }}
          </button>
        </div>
      </template>

      <!-- Notifications -->
      <template #tab-3>
        <div class="max-w-xl">
          <div
            v-for="row in notifRows"
            :key="row.key"
            class="flex items-center justify-between border-b border-themed py-4 last:border-0"
          >
            <div>
              <p class="text-sm font-medium text-heading">{{ t(`settings.notifications.${row.key}`) }}</p>
              <p class="text-xs text-muted">{{ t(`settings.notifications.${row.key}Desc`) }}</p>
            </div>
            <SwitchToggle :model-value="notif[row.key]" @update:model-value="(v) => (notif[row.key] = v)" />
          </div>
          <button
            type="button"
            class="mt-5 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600"
            @click="ui.notifySuccess(t('settings.notifications.saved'))"
          >
            {{ t('common.save') }}
          </button>
        </div>
      </template>
    </Tabs>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { Form } from 'vee-validate'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useReStore } from '@/stores/re'
import { useUiStore } from '@/stores/ui'
import PageHeader from '@/components/app/PageHeader.vue'
import Tabs, { type TabItem } from '@/components/ui/Tabs.vue'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'
import SwitchToggle from '@/components/ui/SwitchToggle.vue'
import FormField from '@/components/ui/FormField.vue'

const { t } = useI18n()
usePageTitle(computed(() => t('settings.title')))
const auth = useAuthStore()
const re = useReStore()
const ui = useUiStore()

const tab = ref(0)
const user = computed(() => auth.user)

type NotifKey = 'email' | 'push' | 'leads' | 'visits'
const notif = reactive<Record<NotifKey, boolean>>({ email: true, push: false, leads: true, visits: true })
const notifRows: { key: NotifKey }[] = [{ key: 'email' }, { key: 'push' }, { key: 'leads' }, { key: 'visits' }]

const tabItems = computed<TabItem[]>(() => [
  { label: t('settings.tabs.profile'), icon: 'user' },
  { label: t('settings.tabs.account'), icon: 'lock' },
  { label: t('settings.tabs.team'), icon: 'users' },
  { label: t('settings.tabs.notifications'), icon: 'bell' },
])

const profileValues = computed(() => ({
  name: user.value?.name ?? '',
  email: user.value?.email ?? '',
  role: user.value?.role ?? '',
  creci: user.value?.creci ?? '',
  phone: user.value?.phone ?? '',
}))

function onProfileSubmit(values: Record<string, any>) {
  auth.updateProfile(values)
  ui.notifySuccess(t('settings.profile.saved'))
}

function onAccountSubmit(_values: Record<string, any>, { resetForm }: { resetForm: () => void }) {
  ui.notifySuccess(t('settings.account.updated'))
  resetForm()
}
</script>
