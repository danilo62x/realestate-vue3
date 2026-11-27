// Domain model for the real-estate template. Human-readable labels render via
// i18n keys (property type, purpose, status, amenities); raw values (titles,
// prices, addresses, names) live in the mock data and stores directly.

export type PropertyType = 'casa' | 'apartamento' | 'comercial' | 'terreno'
export type Purpose = 'venda' | 'aluguel'
export type PropertyStatus = 'disponivel' | 'reservado' | 'vendido'

export interface Property {
  id: number
  slug: string
  title: string
  type: PropertyType
  purpose: Purpose
  status: PropertyStatus
  price: number
  /** monthly condo fee (BRL) — 0 when not applicable */
  condo: number
  /** yearly IPTU tax (BRL) — 0 when not applicable */
  iptu: number
  bedrooms: number
  bathrooms: number
  parking: number
  /** usable area in m² */
  area: number
  address: string
  neighborhood: string
  city: string
  state: string
  lat: number
  lng: number
  description: string
  /** i18n key suffixes under `amenities.<key>` */
  amenities: string[]
  /** number of photos; URLs derived from slug via photoUrl() */
  photos: number
  agentId: number
  featured: boolean
  /** total page views (mock) */
  views: number
  createdAt: string
}

export interface Agent {
  id: number
  name: string
  avatar: string
  phone: string
  email: string
  creci: string
  /** short bio / specialty */
  role: string
}

export type LeadStatus = 'novo' | 'contatado' | 'qualificado' | 'fechado' | 'perdido'

export interface Lead {
  id: number
  name: string
  email: string
  phone: string
  /** property of interest (id) — null for generic inquiries */
  propertyId: number | null
  status: LeadStatus
  source: string
  message: string
  createdAt: string
}

export type VisitStatus = 'agendada' | 'confirmada' | 'realizada' | 'cancelada'

export interface Visit {
  id: number
  propertyId: number
  leadId: number
  /** ISO date-time */
  datetime: string
  status: VisitStatus
  notes: string
}
