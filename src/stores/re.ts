import { defineStore } from 'pinia'
import { ref } from 'vue'
import { AGENTS, LEADS, PROPERTIES, VISITS, photoUrl } from '@/data/mock'
import type { Agent, Lead, LeadStatus, Property, Visit, VisitStatus } from '@/data/types'

function slugify(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

let seq = 1000
const nextId = () => ++seq

export const useReStore = defineStore(
  're-data',
  () => {
    const properties = ref<Property[]>(PROPERTIES)
    const agents = ref<Agent[]>(AGENTS)
    const leads = ref<Lead[]>(LEADS)
    const visits = ref<Visit[]>(VISITS)

    // Properties
    function addProperty(
      p: Omit<Property, 'id' | 'slug' | 'views' | 'createdAt' | 'photos'> & { photos?: number }
    ): Property {
      const id = nextId()
      const property: Property = {
        ...p,
        id,
        slug: `${slugify(p.title)}-${id}`,
        views: 0,
        photos: p.photos ?? 4,
        createdAt: new Date().toISOString().slice(0, 10),
      }
      properties.value = [property, ...properties.value]
      return property
    }
    function updateProperty(id: number, patch: Partial<Property>) {
      properties.value = properties.value.map((p) => (p.id === id ? { ...p, ...patch } : p))
    }
    function removeProperty(id: number) {
      properties.value = properties.value.filter((p) => p.id !== id)
    }

    // Leads
    function addLead(l: Omit<Lead, 'id' | 'createdAt'>): Lead {
      const id = nextId()
      const lead: Lead = { ...l, id, createdAt: new Date().toISOString() }
      leads.value = [lead, ...leads.value]
      return lead
    }
    function updateLeadStatus(id: number, status: LeadStatus) {
      leads.value = leads.value.map((l) => (l.id === id ? { ...l, status } : l))
    }
    function removeLead(id: number) {
      leads.value = leads.value.filter((l) => l.id !== id)
    }

    // Visits
    function addVisit(v: Omit<Visit, 'id'>): Visit {
      const id = nextId()
      const visit: Visit = { ...v, id }
      visits.value = [visit, ...visits.value]
      return visit
    }
    function updateVisitStatus(id: number, status: VisitStatus) {
      visits.value = visits.value.map((v) => (v.id === id ? { ...v, status } : v))
    }

    function reset() {
      properties.value = PROPERTIES
      agents.value = AGENTS
      leads.value = LEADS
      visits.value = VISITS
    }

    return {
      properties,
      agents,
      leads,
      visits,
      addProperty,
      updateProperty,
      removeProperty,
      addLead,
      updateLeadStatus,
      removeLead,
      addVisit,
      updateVisitStatus,
      reset,
    }
  },
  {
    persist: {
      key: 're-data',
    },
  }
)

// re-export for convenience in components
export { photoUrl }
