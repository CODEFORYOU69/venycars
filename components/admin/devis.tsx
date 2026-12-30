"use client"

import { useCallback, useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"

const labels = { nouveau: "Nouveau", en_cours: "En cours", traite: "Traité" }
type Status = keyof typeof labels
type Devis = {
  id: string
  created_at: string
  nom: string
  telephone: string
  email: string | null
  message: string
  statut: Status
}
const date = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Paris",
})
const pageSize = 20

export default function DevisPanel() {
  const [rows, setRows] = useState<Devis[]>([])
  const [filter, setFilter] = useState("")
  const [page, setPage] = useState(0)
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [revision, setRevision] = useState(0)
  const refresh = useCallback(() => setRevision(n => n + 1), [])

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      setError("")
      setRows([])
      const db = createClient()
      const access = await db.rpc("peut_gerer_devis")
      if (!active) return
      if (access.error) throw new Error()
      if (!access.data) {
        setError("Ce compte n’a pas accès aux demandes de devis.")
        return
      }
      let query = db.from("demandes_devis").select("id, created_at, nom, telephone, email, message, statut", { count: "exact" })
      if (filter) query = query.eq("statut", filter)
      const result = await query.order("created_at", { ascending: false }).range(page * pageSize, (page + 1) * pageSize - 1)
      if (!active) return
      if (result.error) throw new Error()
      if (!result.data.length && page > 0) setPage(page - 1)
      setRows(result.data as Devis[])
      setCount(result.count ?? 0)
    }
    load().catch(() => {
      if (active) setError("Suivi des devis indisponible. Vérifiez la configuration Supabase et la boîte du garage.")
    }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [filter, page, revision])

  async function change(row: Devis, statut: Status) {
    setLoading(true)
    try {
      const result = await createClient().from("demandes_devis")
        .update({ statut }).eq("id", row.id).eq("statut", row.statut).select("id").single()
      if (result.error) throw new Error()
      refresh()
    } catch {
      setError("Le changement n’a pas été enregistré. Actualisez la liste et réessayez.")
      setLoading(false)
    }
  }

  return <section className="space-y-4">
    <div className="flex flex-wrap gap-3 items-center">
      <h2 className="font-semibold mr-auto">Demandes de devis{!error && !loading && " (" + count + ")"}</h2>
      <select aria-label="Filtrer par statut" disabled={loading} className="bg-white border rounded-lg p-2 text-sm" value={filter}
        onChange={event => { setPage(0); setFilter(event.target.value) }}>
        <option value="">Tous les statuts</option>
        {Object.entries(labels).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </select>
      <button className="text-sm underline" onClick={refresh} disabled={loading}>Actualiser</button>
    </div>
    {error && <p role="alert" className="text-red-700">{error}</p>}
    {loading && <p role="status">Chargement…</p>}
    {!error && !loading && !rows.length && <p>Aucune demande pour le moment.</p>}
    {rows.map(row => <article key={row.id} className="bg-white rounded-xl p-5 space-y-3 break-words shadow-sm">
      <div className="flex flex-wrap justify-between gap-3">
        <div className="min-w-0">
          <time className="text-gray-500 text-xs" dateTime={row.created_at}>{date.format(new Date(row.created_at))}</time>
          <h3 className="font-semibold">{row.nom}</h3>
        </div>
        <select className="text-sm self-start rounded-lg p-2 bg-gray-100" disabled={loading}
          aria-label={"Statut du devis de " + row.nom} value={row.statut}
          onChange={event => change(row, event.target.value as Status)}>
          {Object.entries(labels).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </div>
      <p className="whitespace-pre-wrap text-sm">{row.message}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <a className="underline" href={"tel:" + row.telephone.replace(/[^+0-9]/g, "")}>{row.telephone}</a>
        {row.email && <a className="underline break-all" href={"mailto:" + encodeURIComponent(row.email).replace("%40", "@")}>{row.email}</a>}
      </div>
    </article>)}
    {!error && count > pageSize && <nav className="flex gap-4 items-center text-sm" aria-label="Pages des devis">
      <button disabled={loading || page === 0} className="disabled:opacity-40" onClick={() => setPage(page - 1)}>Précédent</button>
      <span>{page + 1} / {Math.ceil(count / pageSize)}</span>
      <button disabled={loading || (page + 1) * pageSize >= count} className="disabled:opacity-40" onClick={() => setPage(page + 1)}>Suivant</button>
    </nav>}
  </section>
}
