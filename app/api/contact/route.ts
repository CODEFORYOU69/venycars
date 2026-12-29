import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char] ?? char))

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, phone, email, message } = body
    if (
      typeof name !== "string" || !name.trim() || name.length > 200 ||
      typeof phone !== "string" || !phone.trim() || phone.length > 50 ||
      typeof message !== "string" || !message.trim() || message.length > 8000 ||
      (email !== undefined && email !== null && (typeof email !== "string" || email.length > 254))
    ) {
      return NextResponse.json({ error: "Nom, téléphone et message sont requis." }, { status: 400 })
    }
    const resend = new Resend(process.env.RESEND_API_KEY)
    const result = await resend.emails.send({
      from: "Veny Cars Site <onboarding@resend.dev>",
      to: "venycar69@gmail.com",
      subject: "Nouveau message depuis le site Veny Cars",
      html: `<h2>Nouveau message depuis le site Veny Cars</h2>
        <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
        <p><strong>Téléphone :</strong> ${escapeHtml(phone)}</p>
        <p><strong>Email :</strong> ${escapeHtml(email || "Non renseigné")}</p>
        <hr /><p><strong>Message :</strong></p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    })
    if (result.error) {
      return NextResponse.json({ error: "Erreur lors de l'envoi du message." }, { status: 502 })
    }
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: "Erreur lors de l'envoi du message." }, { status: 500 })
  }
}
