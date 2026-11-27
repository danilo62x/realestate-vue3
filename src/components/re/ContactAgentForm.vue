<template>
  <Form :validation-schema="schema" :initial-values="initialValues" @submit="onSubmit" class="space-y-4">
    <div class="grid gap-4 sm:grid-cols-2">
      <FormField name="name" :label="t('contactForm.name')" placeholder="Maria Silva" />
      <FormField name="phone" :label="t('contactForm.phone')" placeholder="+55 11 90000-0000" />
    </div>
    <FormField name="email" :label="t('contactForm.email')" type="email" placeholder="maria@email.com" />
    <FormField v-if="withDate" name="date" :label="t('contactForm.preferredDate')" type="date" />
    <FormField name="message" as="textarea" :rows="4" :label="t('contactForm.message')" />
    <button
      type="submit"
      class="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-medium text-white transition hover:bg-brand-600"
    >
      <IconBase :name="withDate ? 'calendar' : 'mail'" :size="18" />
      {{ withDate ? t('contactForm.schedule') : t('contactForm.send') }}
    </button>
  </Form>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Form } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup'
import { useI18n } from 'vue-i18n'
import { useReStore } from '@/stores/re'
import { useUiStore } from '@/stores/ui'
import FormField from '@/components/ui/FormField.vue'
import IconBase from '@/components/ui/IconBase.vue'
import type { Property } from '@/data/types'

const props = withDefaults(
  defineProps<{
    /** property the inquiry is about (optional for the generic contact page) */
    property?: Property
    /** show the preferred-date field (schedule-visit variant) */
    withDate?: boolean
  }>(),
  { withDate: false }
)

const { t } = useI18n()
const re = useReStore()
const ui = useUiStore()

const schema = computed(() =>
  toTypedSchema(
    yup.object({
      name: yup.string().required(t('contactForm.errors.name')),
      email: yup.string().email(t('contactForm.errors.email')).required(t('contactForm.errors.email')),
      phone: yup.string().required(t('contactForm.errors.phone')),
    })
  )
)

const initialValues = computed(() => ({
  name: '',
  email: '',
  phone: '',
  date: '',
  message: props.property ? t('contactForm.messageDefault') : '',
}))

function onSubmit(values: Record<string, any>, { resetForm }: { resetForm: () => void }) {
  re.addLead({
    name: values.name,
    email: values.email,
    phone: values.phone,
    propertyId: props.property?.id ?? null,
    status: 'novo',
    source: 'leadSources.site',
    message: values.message + (values.date ? ` (${t('contactForm.preferredDate')}: ${values.date})` : ''),
  })
  ui.notifySuccess(t('contactForm.success'))
  resetForm()
}
</script>
