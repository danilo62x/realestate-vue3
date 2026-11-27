import type { Agent, Lead, Property, PropertyType, Purpose, Visit } from './types'

// ---- Property search / filter / sort -----------------------------------

export interface PropertyFilters {
  query?: string
  purpose?: Purpose | ''
  type?: PropertyType | ''
  neighborhood?: string
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  bathrooms?: number
  parking?: number
  minArea?: number
}

export type SortKey = 'relevance' | 'price-asc' | 'price-desc' | 'area-desc' | 'recent'

export function searchProperties(list: Property[], query: string): Property[] {
  const q = query.trim().toLowerCase()
  if (!q) return list
  return list.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.neighborhood.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.address.toLowerCase().includes(q)
  )
}

export function filterProperties(list: Property[], f: PropertyFilters): Property[] {
  let out = list
  if (f.query) out = searchProperties(out, f.query)
  if (f.purpose) out = out.filter((p) => p.purpose === f.purpose)
  if (f.type) out = out.filter((p) => p.type === f.type)
  if (f.neighborhood) out = out.filter((p) => p.neighborhood === f.neighborhood)
  if (f.minPrice != null) out = out.filter((p) => p.price >= f.minPrice!)
  if (f.maxPrice != null) out = out.filter((p) => p.price <= f.maxPrice!)
  if (f.bedrooms) out = out.filter((p) => p.bedrooms >= f.bedrooms!)
  if (f.bathrooms) out = out.filter((p) => p.bathrooms >= f.bathrooms!)
  if (f.parking) out = out.filter((p) => p.parking >= f.parking!)
  if (f.minArea) out = out.filter((p) => p.area >= f.minArea!)
  return out
}

export function sortProperties(list: Property[], key: SortKey): Property[] {
  const out = [...list]
  switch (key) {
    case 'price-asc':
      return out.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return out.sort((a, b) => b.price - a.price)
    case 'area-desc':
      return out.sort((a, b) => b.area - a.area)
    case 'recent':
      return out.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    case 'relevance':
    default:
      return out.sort((a, b) => Number(b.featured) - Number(a.featured) || b.views - a.views)
  }
}

export interface Paged<T> {
  items: T[]
  page: number
  pageCount: number
  total: number
}

export function paginate<T>(list: T[], page: number, pageSize: number): Paged<T> {
  const total = list.length
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const safe = Math.min(Math.max(1, page), pageCount)
  const start = (safe - 1) * pageSize
  return { items: list.slice(start, start + pageSize), page: safe, pageCount, total }
}

// ---- Lookups ------------------------------------------------------------

export function findBySlug(list: Property[], slug: string): Property | undefined {
  return list.find((p) => p.slug === slug)
}

export function agentById(agents: Agent[], id: number): Agent | undefined {
  return agents.find((a) => a.id === id)
}

export function propertyById(list: Property[], id: number | null): Property | undefined {
  if (id == null) return undefined
  return list.find((p) => p.id === id)
}

export function leadById(leads: Lead[], id: number): Lead | undefined {
  return leads.find((l) => l.id === id)
}

/** Properties similar to the given one (same type or neighborhood). */
export function similarProperties(list: Property[], p: Property, limit = 3): Property[] {
  return list
    .filter((x) => x.id !== p.id && (x.type === p.type || x.neighborhood === p.neighborhood))
    .sort((a, b) => Number(a.neighborhood !== p.neighborhood) - Number(b.neighborhood !== p.neighborhood))
    .slice(0, limit)
}

export function uniqueNeighborhoods(list: Property[]): string[] {
  return Array.from(new Set(list.map((p) => p.neighborhood))).sort()
}

// ---- Dashboard metrics --------------------------------------------------

export interface ReMetrics {
  activeProperties: number
  newLeads: number
  scheduledVisits: number
  totalViews: number
}

export function computeMetrics(properties: Property[], leads: Lead[], visits: Visit[]): ReMetrics {
  return {
    activeProperties: properties.filter((p) => p.status === 'disponivel').length,
    newLeads: leads.filter((l) => l.status === 'novo').length,
    scheduledVisits: visits.filter((v) => v.status === 'agendada' || v.status === 'confirmada').length,
    totalViews: properties.reduce((s, p) => s + p.views, 0),
  }
}

/** Counts of properties grouped by type (for the dashboard donut). */
export function countByType(properties: Property[]): Record<PropertyType, number> {
  const out: Record<PropertyType, number> = { casa: 0, apartamento: 0, comercial: 0, terreno: 0 }
  for (const p of properties) out[p.type]++
  return out
}

/** Counts of properties grouped by status. */
export function countByStatus(properties: Property[]) {
  return {
    disponivel: properties.filter((p) => p.status === 'disponivel').length,
    reservado: properties.filter((p) => p.status === 'reservado').length,
    vendido: properties.filter((p) => p.status === 'vendido').length,
  }
}

export function isToday(iso: string): boolean {
  const d = new Date(iso)
  const now = new Date()
  return d.toDateString() === now.toDateString()
}
