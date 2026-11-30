import fs from "fs/promises"
import path from "path"
import { v4 as uuidv4 } from "uuid"
import type {
  SiteSettings,
  PageContent,
  PostContent,
  ServiceContent,
  CareerContent,
  MediaItem,
  CMSUser,
  IncidentRecord,
} from "@/types"

const CONTENT_DIR = path.join(process.cwd(), "content")

// Ensure directories exist
async function ensureDir(dir: string) {
  try {
    await fs.mkdir(dir, { recursive: true })
  } catch {
    // directory may already exist
  }
}

// Helper to read JSON file
async function readJSON<T>(filePath: string): Promise<T | null> {
  try {
    const data = await fs.readFile(filePath, "utf-8")
    return JSON.parse(data) as T
  } catch {
    return null
  }
}

// Helper to write JSON file
async function writeJSON<T>(filePath: string, data: T): Promise<void> {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8")
}

// ---------- Site Settings ----------
const SETTINGS_FILE = path.join(CONTENT_DIR, "settings", "settings.json")

export async function getSettings(): Promise<SiteSettings | null> {
  const defaultSettings: SiteSettings = {
    site_name_ar: "مركز دراسات السلام والمُناخ – CPCS",
    site_name_en: "Center for Peace and Climate Studies (CPCS)",
    site_tagline_ar: "بناء السلام البيئي والمجتمعي والتنمية المستدامة في اليمن",
    site_tagline_en: "Building environmental and community peace and sustainable development in Yemen",
    logo_url: "/images/logo.png",
    favicon_url: "/images/favicon.ico",
    primary_color: "#16a34a",
    secondary_color: "#15803d",
    contact_email: "info@cpcsyemen.org",
    contact_phone: "+967733964679",
    contact_address_ar: "محافظة تعز – اليمن",
    contact_address_en: "Taiz Governorate, Yemen",
    facebook_url: "https://facebook.com/cpcsyemen",
    twitter_url: "https://twitter.com/cpcsyemen",
    linkedin_url: "https://linkedin.com/company/cpcsyemen",
    telegram_url: "https://t.me/cpcsyemen",
    whatsapp_url: "https://wa.me/967733964679",
    footer_text_ar: "جميع الحقوق محفوظة © 2026 مركز دراسات السلام والمُناخ (CPCS)",
    footer_text_en: "All rights reserved © 2026 Center for Peace and Climate Studies (CPCS)",
    updated_at: new Date().toISOString(),
  }
  const existing = await readJSON<SiteSettings>(SETTINGS_FILE)
  return existing ?? defaultSettings
}

export async function saveSettings(settings: SiteSettings): Promise<void> {
  await ensureDir(path.join(CONTENT_DIR, "settings"))
  await writeJSON(SETTINGS_FILE, { ...settings, updated_at: new Date().toISOString() })
}

// ---------- Generic CRUD for content collections ----------
function collectionFile(collection: string, id?: string) {
  const dir = path.join(CONTENT_DIR, collection)
  return id ? path.join(dir, `${id}.json`) : dir
}

async function getCollection<T>(collection: string): Promise<T[]> {
  const dir = collectionFile(collection)
  try {
    const files = await fs.readdir(dir)
    const items: T[] = []
    for (const file of files) {
      if (file.endsWith(".json")) {
        const item = await readJSON<T>(path.join(dir, file))
        if (item) items.push(item)
      }
    }
    return items.sort((a: any, b: any) =>
      new Date(b.updated_at || b.created_at).getTime() -
      new Date(a.updated_at || a.created_at).getTime()
    )
  } catch {
    return []
  }
}

async function getItem<T>(collection: string, id: string): Promise<T | null> {
  return readJSON<T>(collectionFile(collection, id))
}

async function createItem<T>(
  collection: string,
  data: Omit<T, "id" | "created_at" | "updated_at">
): Promise<T> {
  await ensureDir(collectionFile(collection))
  const id = uuidv4()
  const now = new Date().toISOString()
  const item = { ...data, id, created_at: now, updated_at: now } as T
  await writeJSON(collectionFile(collection, id), item)
  return item
}

async function updateItem<T>(
  collection: string,
  id: string,
  data: Partial<T>
): Promise<T | null> {
  const existing = await getItem<T>(collection, id)
  if (!existing) return null
  const updated = { ...existing, ...data, updated_at: new Date().toISOString() } as T
  await writeJSON(collectionFile(collection, id), updated)
  return updated
}

async function deleteItem(collection: string, id: string): Promise<boolean> {
  try {
    await fs.unlink(collectionFile(collection, id))
    return true
  } catch {
    return false
  }
}

// ---------- Pages ----------
export async function getPages(): Promise<PageContent[]> {
  return getCollection<PageContent>("pages")
}

export async function getPage(slug: string): Promise<PageContent | null> {
  const pages = await getPages()
  return pages.find((p) => p.slug === slug) ?? null
}

export async function getPageById(id: string): Promise<PageContent | null> {
  return getItem<PageContent>("pages", id)
}

export async function createPage(data: Omit<PageContent, "id" | "created_at" | "updated_at">) {
  return createItem<PageContent>("pages", data)
}

export async function updatePage(id: string, data: Partial<PageContent>) {
  return updateItem<PageContent>("pages", id, data)
}

export async function deletePage(id: string) {
  return deleteItem("pages", id)
}

// ---------- Posts ----------
export async function getPosts(): Promise<PostContent[]> {
  return getCollection<PostContent>("posts")
}

export async function getPost(slug: string): Promise<PostContent | null> {
  const posts = await getPosts()
  return posts.find((p) => p.slug === slug) ?? null
}

export async function createPost(data: Omit<PostContent, "id" | "created_at" | "updated_at">) {
  return createItem<PostContent>("posts", data)
}

export async function updatePost(id: string, data: Partial<PostContent>) {
  return updateItem<PostContent>("posts", id, data)
}

export async function deletePost(id: string) {
  return deleteItem("posts", id)
}

// ---------- Services ----------
export async function getServices(): Promise<ServiceContent[]> {
  return getCollection<ServiceContent>("services")
}

export async function getService(slug: string): Promise<ServiceContent | null> {
  const services = await getServices()
  return services.find((s) => s.slug === slug) ?? null
}

export async function createService(data: Omit<ServiceContent, "id" | "created_at" | "updated_at">) {
  return createItem<ServiceContent>("services", data)
}

export async function updateService(id: string, data: Partial<ServiceContent>) {
  return updateItem<ServiceContent>("services", id, data)
}

export async function deleteService(id: string) {
  return deleteItem("services", id)
}

// ---------- Careers ----------
export async function getCareers(): Promise<CareerContent[]> {
  return getCollection<CareerContent>("careers")
}

export async function getCareer(slug: string): Promise<CareerContent | null> {
  const careers = await getCareers()
  return careers.find((c) => c.slug === slug) ?? null
}

export async function createCareer(data: Omit<CareerContent, "id" | "created_at" | "updated_at">) {
  return createItem<CareerContent>("careers", data)
}

export async function updateCareer(id: string, data: Partial<CareerContent>) {
  return updateItem<CareerContent>("careers", id, data)
}

export async function deleteCareer(id: string) {
  return deleteItem("careers", id)
}

// ---------- Media ----------
export async function getMedia(): Promise<MediaItem[]> {
  return getCollection<MediaItem>("media")
}

export async function addMedia(data: Omit<MediaItem, "id" | "created_at" | "updated_at">) {
  return createItem<MediaItem>("media", data)
}

export async function deleteMedia(id: string) {
  return deleteItem("media", id)
}

// ---------- Users (CMS auth) ----------
export async function getUsers(): Promise<CMSUser[]> {
  return getCollection<CMSUser>("users")
}

export async function getUserByUsername(username: string): Promise<CMSUser | null> {
  const users = await getUsers()
  return users.find((u) => u.username === username) ?? null
}

export async function createCMSUser(data: Omit<CMSUser, "id" | "created_at">) {
  return createItem<CMSUser>("users", data)
}

// ---------- Incidents (Digital Monitoring Platform) ----------
export async function getIncidents(): Promise<IncidentRecord[]> {
  return getCollection<IncidentRecord>("incidents")
}

export async function getIncident(id: string): Promise<IncidentRecord | null> {
  return getItem<IncidentRecord>("incidents", id)
}

export async function createIncident(data: Omit<IncidentRecord, "id" | "created_at" | "updated_at">) {
  return createItem<IncidentRecord>("incidents", data)
}

export async function updateIncident(id: string, data: Partial<IncidentRecord>) {
  return updateItem<IncidentRecord>("incidents", id, data)
}

export async function deleteIncident(id: string) {
  return deleteItem("incidents", id)
}
