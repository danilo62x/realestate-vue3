<template>
  <Teleport to="body">
    <div
      v-if="lead"
      class="fixed inset-0 z-[80] flex justify-end bg-gray-900/50"
      @click.self="emit('close')"
    >
      <aside class="surface-card flex h-full w-full max-w-md flex-col border-l shadow-theme-xl">
        <header class="flex items-center justify-between border-b border-themed px-5 py-4">
          <h3 class="text-base font-semibold text-heading">{{ t('leads.drawer.title') }}</h3>
          <button
            type="button"
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            :aria-label="t('common.close')"
            @click="emit('close')"
          >
            <IconBase name="x" :size="20" />
          </button>
        </header>

        <div class="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          <div class="flex items-center gap-3">
            <Avatar :name="lead.name" size="lg" />
            <div>
              <p class="text-lg font-semibold text-heading">{{ lead.name }}</p>
              <p class="text-sm text-muted">{{ formatDate(lead.createdAt, locale) }} · {{ t(lead.source) }}</p>
            </div>
          </div>

          <div>
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{{ t('leads.drawer.contact') }}</p>
            <div class="space-y-2 text-sm">
              <a :href="`mailto:${lead.email}`" class="flex items-center gap-2 text-body hover:text-brand-600">
                <IconBase name="mail" :size="16" /> {{ lead.email }}
              </a>
              <a :href="`tel:${lead.phone}`" class="flex items-center gap-2 text-body hover:text-brand-600">
                <IconBase name="phone" :size="16" /> {{ lead.phone }}
              </a>
            </div>
          </div>

          <div>
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{{ t('leads.drawer.interest') }}</p>
            <RouterLink
              v-if="prop"
              :to="`/imovel/${prop.slug}`"
              class="flex items-center gap-2 rounded-lg border border-themed p-3 text-sm hover:border-brand-300"
            >
              <IconBase name="building" :size="18" class="text-brand-500" />
              <span class="font-medium text-heading">{{ prop.title }}</span>
            </RouterLink>
            <p v-else class="text-sm text-muted">{{ t('leads.drawer.noProperty') }}</p>
          </div>

          <div>
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{{ t('leads.drawer.message') }}</p>
            <p class="rounded-lg bg-gray-50 p-3 text-sm text-body dark:bg-gray-900">{{ lead.message }}</p>
          </div>

          <div>
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{{ t('leads.drawer.changeStatus') }}</p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="s in STATUSES"
                :key="s"
                type="button"
                class="rounded-lg border px-3 py-1.5 text-sm font-medium transition"
                :class="lead.status === s ? 'border-brand-500 bg-brand-500 text-white' : 'border-themed text-body hover:border-brand-300'"
                @click="changeStatus(s)"
              >
                {{ t(`leadStatuses.${s}`) }}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useReStore } from '@/stores/re'
import { useUiStore } from '@/stores/ui'
import { propertyById } from '@/data/query'
import { formatDate } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import Avatar from '@/components/ui/Avatar.vue'
import type { Lead, LeadStatus } from '@/data/types'

const props = defineProps<{ lead: Lead | null }>()
const emit = defineEmits<{ (e: 'close'): void }>()

const STATUSES: LeadStatus[] = ['novo', 'contatado', 'qualificado', 'fechado', 'perdido']

const { t, locale } = useI18n()
const re = useReStore()
const ui = useUiStore()

const prop = computed(() => (props.lead ? propertyById(re.properties, props.lead.propertyId) : undefined))

function changeStatus(s: LeadStatus) {
  if (!props.lead) return
  re.updateLeadStatus(props.lead.id, s)
  ui.notifySuccess(t('leads.statusUpdated'))
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.lead) emit('close')
}

onMounted(() => document.addEventListener('keydown', onKey))
onUnmounted(() => document.removeEventListener('keydown', onKey))
</script>
