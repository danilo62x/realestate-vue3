<template>
  <div v-if="!property" class="mx-auto max-w-3xl px-4 py-20">
    <EmptyState icon="building" :title="t('detail.notFound')" :description="t('detail.notFoundDesc')">
      <template #action>
        <RouterLink to="/imoveis" class="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600">
          {{ t('detail.backToListings') }}
        </RouterLink>
      </template>
    </EmptyState>
  </div>

  <div v-else class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('nav.home'), href: '/', icon: 'home' },
        { label: t('nav.listings'), href: '/imoveis' },
        { label: property.title },
      ]"
    />

    <div class="mt-5">
      <Gallery :slug="property.slug" :count="property.photos" :alt="property.title" />
    </div>

    <div class="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
      <!-- Main -->
      <div class="space-y-8">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <PropertyBadges :purpose="property.purpose" />
            <PropertyBadges :status="property.status" />
            <span class="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-muted dark:bg-gray-800">{{ t(`types.${property.type}`) }}</span>
          </div>
          <div class="mt-3 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 class="text-2xl font-bold text-heading sm:text-3xl">{{ property.title }}</h1>
              <p class="mt-1 flex items-center gap-1.5 text-muted">
                <IconBase name="map-pin" :size="16" /> {{ property.address }} — {{ property.neighborhood }}, {{ property.city }}/{{ property.state }}
              </p>
            </div>
            <div class="text-right">
              <p class="text-3xl font-bold text-brand-600 dark:text-brand-400">
                {{ formatCurrency(property.price, lang) }}
                <span v-if="property.purpose === 'aluguel'" class="text-base font-normal text-muted"> {{ t('detail.perMonth') }}</span>
              </p>
              <p v-if="property.condo > 0 || property.iptu > 0" class="text-xs text-muted">
                <template v-if="property.condo > 0">{{ t('card.condo') }} {{ formatCurrency(property.condo, lang) }}</template>
                <template v-if="property.condo > 0 && property.iptu > 0"> · </template>
                <template v-if="property.iptu > 0">{{ t('card.iptu') }} {{ formatCurrency(property.iptu, lang) }}</template>
              </p>
            </div>
          </div>
        </div>

        <!-- Specs -->
        <div class="grid grid-cols-2 gap-4 rounded-2xl border border-themed p-5 sm:grid-cols-4">
          <div v-if="!isLand && property.type !== 'comercial'" class="flex flex-col items-center gap-1 text-center">
            <IconBase name="bed" :size="22" class="text-brand-500" />
            <span class="text-lg font-bold text-heading">{{ property.bedrooms }}</span>
            <span class="text-xs text-muted">{{ t('specs.bedrooms') }}</span>
          </div>
          <div v-if="!isLand" class="flex flex-col items-center gap-1 text-center">
            <IconBase name="bath" :size="22" class="text-brand-500" />
            <span class="text-lg font-bold text-heading">{{ property.bathrooms }}</span>
            <span class="text-xs text-muted">{{ t('specs.bathrooms') }}</span>
          </div>
          <div class="flex flex-col items-center gap-1 text-center">
            <IconBase name="car" :size="22" class="text-brand-500" />
            <span class="text-lg font-bold text-heading">{{ property.parking }}</span>
            <span class="text-xs text-muted">{{ t('specs.parking') }}</span>
          </div>
          <div class="flex flex-col items-center gap-1 text-center">
            <IconBase name="ruler" :size="22" class="text-brand-500" />
            <span class="text-lg font-bold text-heading">{{ formatNumber(property.area, lang) }}</span>
            <span class="text-xs text-muted">m²</span>
          </div>
        </div>

        <!-- Description -->
        <section>
          <h2 class="text-lg font-semibold text-heading">{{ t('detail.description') }}</h2>
          <p class="mt-3 leading-relaxed text-body">{{ property.description }}</p>
        </section>

        <!-- Amenities -->
        <section>
          <h2 class="text-lg font-semibold text-heading">{{ t('detail.amenities') }}</h2>
          <div class="mt-4">
            <AmenityList :amenities="property.amenities" />
          </div>
        </section>

        <!-- Location -->
        <section>
          <h2 class="mb-3 text-lg font-semibold text-heading">{{ t('detail.location') }}</h2>
          <MapPlaceholder :property="property" :height="320" />
        </section>
      </div>

      <!-- Sidebar -->
      <aside class="space-y-5 lg:sticky lg:top-20 lg:self-start">
        <AgentCard v-if="agent" :agent="agent" />

        <div class="surface-card rounded-2xl border p-5">
          <div class="flex gap-2">
            <button
              type="button"
              class="flex-1 rounded-lg py-2 text-sm font-medium transition"
              :class="!scheduleMode ? 'bg-brand-500 text-white' : 'border border-themed text-body'"
              @click="scheduleMode = false"
            >
              {{ t('detail.interested') }}
            </button>
            <button
              type="button"
              class="flex-1 rounded-lg py-2 text-sm font-medium transition"
              :class="scheduleMode ? 'bg-brand-500 text-white' : 'border border-themed text-body'"
              @click="scheduleMode = true"
            >
              {{ t('detail.scheduleVisit') }}
            </button>
          </div>
          <div class="mt-4">
            <ContactAgentForm :key="scheduleMode ? 'sched' : 'int'" :property="property" :with-date="scheduleMode" />
          </div>
        </div>

        <div class="flex gap-2">
          <button
            type="button"
            class="flex flex-1 items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition"
            :class="isFav ? 'border-error-300 text-error-600' : 'border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'"
            @click="favorites.toggle(property.slug)"
          >
            <IconBase :name="isFav ? 'heart-filled' : 'heart'" :size="16" />
            {{ isFav ? t('card.unfavorite') : t('card.favorite') }}
          </button>
          <button
            type="button"
            class="flex items-center justify-center gap-2 rounded-lg border border-themed px-4 py-2.5 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="ui.notify(t('detail.share'), 'info')"
          >
            <IconBase name="share" :size="16" />
          </button>
        </div>
      </aside>
    </div>

    <!-- Similar -->
    <section v-if="similar.length > 0" class="mt-14">
      <h2 class="text-xl font-bold text-heading">{{ t('detail.similar') }}</h2>
      <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <PropertyCard v-for="p in similar" :key="p.id" :property="p" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useReStore } from '@/stores/re'
import { useFavoritesStore } from '@/stores/favorites'
import { useUiStore } from '@/stores/ui'
import { findBySlug, agentById, similarProperties } from '@/data/query'
import { formatCurrency, formatNumber } from '@/lib/format'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import IconBase from '@/components/ui/IconBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import Gallery from '@/components/re/Gallery.vue'
import AmenityList from '@/components/re/AmenityList.vue'
import AgentCard from '@/components/re/AgentCard.vue'
import MapPlaceholder from '@/components/re/MapPlaceholder.vue'
import ContactAgentForm from '@/components/re/ContactAgentForm.vue'
import PropertyCard from '@/components/re/PropertyCard.vue'
import PropertyBadges from '@/components/re/PropertyBadges.vue'

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
const route = useRoute()
const re = useReStore()
const favorites = useFavoritesStore()
const ui = useUiStore()

const slug = computed(() => (route.params.slug as string) ?? '')
const property = computed(() => findBySlug(re.properties, slug.value))
const agent = computed(() => (property.value ? agentById(re.agents, property.value.agentId) : undefined))
const similar = computed(() => (property.value ? similarProperties(re.properties, property.value) : []))
const isLand = computed(() => property.value?.type === 'terreno')
const isFav = computed(() => favorites.slugs.includes(slug.value))

const scheduleMode = ref(false)

usePageTitle(computed(() => property.value?.title))
</script>
