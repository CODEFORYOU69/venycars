import { cache } from "react"
import type { Realisation } from "./realisations"
import type { Vehicule } from "./vehicules"

// Public, anonymous reads only. Never cache a visitor's cookies in an ISR page.
async function read<T>(table: "realisations" | "vehicules", fields: string): Promise<T[] | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return null
  const query = new URLSearchParams({select: fields, order: "created_at.desc"})
  try {
    const response = await fetch(`${url}/rest/v1/${table}?${query}`, {
      headers: { apikey: key, ...(key.startsWith("eyJ") ? {Authorization: "Bearer " + key} : {}) },
      next: { revalidate: 300 }, signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) throw new Error(String(response.status))
    const rows = await response.json()
    return Array.isArray(rows) ? rows : null
  } catch {
    console.error("Lecture du catalogue indisponible", table)
    return null
  }
}

export const projects = cache(() => read<Realisation>("realisations", "id,titre,information,image_avant_url,image_apres_url,created_at"))
export const cars = cache(() => read<Vehicule>("vehicules", "id,marque,modele,annee,prix,kilometrage,carburant,image_urls,information,vendu,created_at"))
