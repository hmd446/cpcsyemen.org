export interface SiteSettings {
  site_name_ar: string
  site_name_en: string
  site_tagline_ar: string
  site_tagline_en: string
  logo_url: string
  favicon_url: string
  primary_color: string
  secondary_color: string
  contact_email: string
  contact_phone: string
  contact_address_ar: string
  contact_address_en: string
  facebook_url: string
  twitter_url: string
  linkedin_url: string
  telegram_url: string
  whatsapp_url: string
  footer_text_ar: string
  footer_text_en: string
  updated_at: string
}

export interface PageContent {
  id: string
  title_ar: string
  title_en: string
  slug: string
  content_ar: string
  content_en: string
  excerpt_ar?: string
  excerpt_en?: string
  featured_image?: string
  status: "published" | "draft" | "archived"
  created_at: string
  updated_at: string
}

export interface PostContent {
  id: string
  title_ar: string
  title_en: string
  slug: string
  content_ar: string
  content_en: string
  excerpt_ar?: string
  excerpt_en?: string
  featured_image?: string
  category: string
  status: "published" | "draft" | "archived"
  created_at: string
  updated_at: string
}

export interface ServiceContent {
  id: string
  title_ar: string
  title_en: string
  slug: string
  description_ar: string
  description_en: string
  icon: string
  featured_image?: string
  status: "published" | "draft" | "archived"
  order: number
  created_at: string
  updated_at: string
}

export interface CareerContent {
  id: string
  title_ar: string
  title_en: string
  slug: string
  description_ar: string
  description_en: string
  location_ar: string
  location_en: string
  employment_type: string
  deadline: string
  application_url: string
  status: "published" | "draft" | "archived"
  created_at: string
  updated_at: string
}

export interface MediaItem {
  id: string
  filename: string
  original_name: string
  url: string
  mime_type: string
  size: number
  created_at: string
  updated_at: string
}

export interface CMSUser {
  id: string
  username: string
  email: string
  role: "admin" | "editor"
  password_hash: string
  created_at: string
}

export interface IncidentRecord {
  id: string
  case_number: string
  title_ar: string
  title_en: string
  description_ar: string
  description_en: string
  violence_type: string
  source_platform: string
  severity: string
  governorate: string
  city: string
  latitude?: number
  longitude?: number
  incident_date: string
  status: string
  anonymized: boolean
  notes?: string
  created_at: string
  updated_at: string
}
