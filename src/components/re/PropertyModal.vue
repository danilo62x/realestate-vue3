<template>
  <ModalBase
    :model-value="open"
    :title="editing ? t('properties.editTitle') : t('properties.newTitle')"
    size="xl"
    @update:model-value="(v) => !v && emit('close')"
  >
    <Form :validation-schema="schema" :initial-values="initialValues" @submit="onSubmit" class="space-y-4">
      <FormField name="title" :label="t('properties.fields.title')" placeholder="Apartamento 3 dormitórios..." />
      <div class="grid gap-4 sm:grid-cols-3">
        <FormField name="type" as="select" :label="t('properties.fields.type')">
          <option v-for="tp in TYPES" :key="tp" :value="tp">{{ t(`types.${tp}`) }}</option>
        </FormField>
        <FormField name="purpose" as="select" :label="t('properties.fields.purpose')">
          <option v-for="p in PURPOSES" :key="p" :value="p">{{ t(`purposes.${p}`) }}</option>
        </FormField>
        <FormField name="status" as="select" :label="t('properties.fields.status')">
          <option v-for="s in STATUSES" :key="s" :value="s">{{ t(`statuses.${s}`) }}</option>
        </FormField>
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <FormField name="price" :label="t('properties.fields.price')" type="number" />
        <FormField name="area" :label="t('properties.fields.area')" type="number" />
      </div>
      <div class="grid gap-4 sm:grid-cols-3">
        <FormField name="bedrooms" :label="t('properties.fields.bedrooms')" type="number" />
        <FormField name="bathrooms" :label="t('properties.fields.bathrooms')" type="number" />
        <FormField name="parking" :label="t('properties.fields.parking')" type="number" />
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <FormField name="neighborhood" :label="t('properties.fields.neighborhood')" placeholder="Pinheiros" />
        <FormField name="city" :label="t('properties.fields.city')" />
      </div>
      <FormField name="address" :label="t('properties.fields.address')" placeholder="Rua, número" />
      <FormField name="description" as="textarea" :rows="3" :label="t('properties.fields.description')" />

      <div class="rounded-xl border border-dashed border-themed p-5 text-center">
        <span class="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
          <IconBase name="upload" :size="20" />
        </span>
        <p class="mt-2 text-sm font-medium text-body">{{ t('properties.uploadPhotos') }}</p>
        <p class="text-xs text-muted">{{ t('properties.uploadHint') }}</p>
      </div>

      <FormField name="featured" as="checkbox" :label="t('properties.fields.featured')" />

      <div class="flex justify-end gap-2 pt-2">
        <button
          type="button"
          class="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
          @click="emit('close')"
        >
          {{ t('common.cancel') }}
        </button>
        <button type="submit" class="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600">
          {{ t('common.save') }}
        </button>
      </div>
    </Form>
  </ModalBase>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Form } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup'
import { useI18n } from 'vue-i18n'
import { useReStore } from '@/stores/re'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import ModalBase from '@/components/ui/ModalBase.vue'
import FormField from '@/components/ui/FormField.vue'
import IconBase from '@/components/ui/IconBase.vue'
import type { Property, PropertyType, Purpose, PropertyStatus } from '@/data/types'

const props = defineProps<{
  open: boolean
  property?: Property | null
}>()

const emit = defineEmits<{ (e: 'close'): void }>()

const TYPES: PropertyType[] = ['casa', 'apartamento', 'comercial', 'terreno']
const PURPOSES: Purpose[] = ['venda', 'aluguel']
const STATUSES: PropertyStatus[] = ['disponivel', 'reservado', 'vendido']

const { t } = useI18n()
const re = useReStore()
const ui = useUiStore()
const auth = useAuthStore()

const editing = computed(() => Boolean(props.property))

const schema = computed(() =>
  toTypedSchema(
    yup.object({
      title: yup.string().required(t('properties.errors.title')),
      price: yup
        .number()
        .typeError(t('properties.errors.price'))
        .positive(t('properties.errors.price'))
        .required(t('properties.errors.price')),
    })
  )
)

const initialValues = computed(() => ({
  title: props.property?.title ?? '',
  type: props.property?.type ?? 'apartamento',
  purpose: props.property?.purpose ?? 'venda',
  status: props.property?.status ?? 'disponivel',
  price: props.property?.price ?? 0,
  bedrooms: props.property?.bedrooms ?? 0,
  bathrooms: props.property?.bathrooms ?? 0,
  parking: props.property?.parking ?? 0,
  area: props.property?.area ?? 0,
  neighborhood: props.property?.neighborhood ?? '',
  city: props.property?.city ?? 'São Paulo',
  address: props.property?.address ?? '',
  description: props.property?.description ?? '',
  featured: props.property?.featured ?? false,
}))

function onSubmit(values: Record<string, any>) {
  const agentId = auth.user?.id ?? 1
  const payload = {
    title: values.title,
    type: values.type as PropertyType,
    purpose: values.purpose as Purpose,
    status: values.status as PropertyStatus,
    price: Number(values.price),
    condo: props.property?.condo ?? 0,
    iptu: props.property?.iptu ?? 0,
    bedrooms: Number(values.bedrooms),
    bathrooms: Number(values.bathrooms),
    parking: Number(values.parking),
    area: Number(values.area),
    neighborhood: values.neighborhood,
    city: values.city,
    state: props.property?.state ?? 'SP',
    address: values.address,
    lat: props.property?.lat ?? -23.56,
    lng: props.property?.lng ?? -46.65,
    description: values.description,
    amenities: props.property?.amenities ?? [],
    featured: values.featured,
    agentId: props.property?.agentId ?? agentId,
  }
  if (editing.value && props.property) {
    re.updateProperty(props.property.id, payload)
    ui.notifySuccess(t('properties.updated'))
  } else {
    re.addProperty(payload)
    ui.notifySuccess(t('properties.created'))
  }
  emit('close')
}
</script>
