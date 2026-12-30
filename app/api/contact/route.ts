import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { Resend } from "resend"

const garage = "venycar69@gmail.com"
const from = "Veny Cars <devis@venycars.fr>"

// Limite locale complémentaire par instance. Aucun contenu de devis dans les logs.
const attempts = new Map<string, number[]>()
function limited(key: string, maximum: number) {
  const now = Date.now()
  const cutoff = now - 600_000
  const recent = (attempts.get(key) || []).filter(t => t > cutoff)
  if (recent.length >= maximum) return true
  if (attempts.size >= 3000) {
    for (const [k, times] of Array.from(attempts)) {
      if (times[times.length - 1] <= cutoff) attempts.delete(k)
    }
    if (attempts.size >= 3000) return true
  }
  attempts.set(key, [...recent, now])
  return false
}

type RequestFields = { name: string; phone: string; email: string; message: string }

async function save({ name, phone, email, message }: RequestFields) {
  try {
    const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    })
    const { error } = await db.rpc("deposer_devis", {
      p_nom: name, p_telephone: phone, p_email: email || null, p_message: message,
    }).abortSignal(AbortSignal.timeout(4500))
    if (!error) return true
    console.error("devis.stockage", error.code)
  } catch {
    console.error("devis.stockage.indisponible")
  }
  return false
}

async function send(to: string, subject: string, text: string, replyTo: string | undefined, kind: string) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const result = await resend.emails.send({ from, to, subject, text, replyTo })
    if (result.data?.id) return true
    console.error("devis." + kind, result.error?.name)
  } catch {
    console.error("devis." + kind + ".indisponible")
  }
  return false
}

export async function POST(req: NextRequest) {
  const invalid = () => NextResponse.json({ error: "Vérifiez les champs de votre demande." }, { status: 400 })
  if (!req.headers.get("content-type")?.startsWith("application/json")) return invalid()
  if (Number(req.headers.get("content-length")) > 50000) return invalid()
  const body = await req.json().catch(() => null)
  if (!body || body.website) return invalid()
  const { name, phone, message, email = "" } = body
  if (
    typeof name !== "string" || !name.trim() || name.length > 200 ||
    typeof phone !== "string" || !phone.trim() || phone.length > 50 ||
    typeof message !== "string" || !message.trim() || message.length > 8000 ||
    (email != null && typeof email !== "string")
  ) return invalid()
  const address = (email || "").trim()
  if (address && (address.length > 254 || !/^[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(address))) return invalid()
  const ip = req.headers.get("x-vercel-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip")
  if (ip && limited("ip:" + ip, 6)) {
    return NextResponse.json({ error: "Merci de patienter avant de réessayer." }, { status: 429 })
  }

  const saved = await save({ name, phone, email: address, message })
  const notified = await send(garage, "Nouvelle demande de devis • Veny Cars", [
    "Nom : " + name.trim(), "Téléphone : " + phone.trim(), "Email : " + (address || "Non renseigné"),
    "", message.trim(), "", saved ? "Suivi : https://www.venycars.fr/admin" : "Conservez cet email. La sauvegarde en ligne a échoué.",
  ].join("\n"), address || undefined, "notification")

  if (!saved && !notified) {
    return NextResponse.json({ error: "Envoi indisponible. Appelez le 07 77 73 46 64." }, { status: 503 })
  }
  // Texte fixe uniquement. Aucune saisie du visiteur n'est retransmise au destinataire.
  if (address && address.toLowerCase() !== garage && !limited("mail:" + address.toLowerCase(), 2)) {
    await send(address, "Votre demande de devis chez Veny Cars", [
      "Bonjour,", "", "Nous avons bien reçu votre demande de devis. L’atelier vous recontactera pour faire le point sur votre véhicule.",
      "Pour ajouter des photos, répondez à cet email en précisant votre nom et le modèle du véhicule.",
      "", "Veny Cars", "2 chemin des Platanes, 69230 Saint-Genis-Laval",
      "Du lundi au vendredi de 8 h 30 à 18 h", "07 77 73 46 64", "https://www.venycars.fr",
    ].join("\n"), garage, "accuse")
  }
  return NextResponse.json({ success: true })
}
