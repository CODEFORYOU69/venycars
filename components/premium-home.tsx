"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { directory, slugs, projectPath, workshop, hours } from "@/lib/workshop"
import { Studio } from "./studio"
import { Services, Insurance, Drive, Ink, Signature } from "./atelier"
import { Instrument_Serif } from "next/font/google"
import Image from "next/image"
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Menu, X, Phone, MapPin, MoveHorizontal } from "lucide-react"
import { motion, useMotionTemplate, useMotionValueEvent, type MotionStyle, useReducedMotion, useScroll, useTransform } from "motion/react"
import type { Realisation } from "@/lib/realisations"
import type { Vehicule } from "@/lib/vehicules"

const display = Instrument_Serif({ weight:"400", style:["normal","italic"], subsets:["latin"], variable:"--display" })

const links = [
  ["L’atelier", "#services"], ["Avant / Après", "#transformation"],
  ["Assurance", "#loi-hamon"], ["Véhicules", "#achat-vente"],
] as const
const phone = "tel:" + workshop.phone
const whatsapp = "https://wa.me/33777734664"

function Wordmark({inside = false}: {inside?: boolean}) {
  return <a className="vc-wordmark" href={inside ? "/" : "#accueil"} aria-label="Veny Cars — accueil"><svg viewBox="0 0 90 44" width="72" fill="currentColor" aria-hidden="true"><path d="M1 3h12l12 28L42 3h6L24 42h-6Z M50 3h38l-4 6H56L40 35h30l-4 6H26Z" /></svg></a>
}

export function Nav({inside = false}: {inside?: boolean}) {
  const menu = inside ? [["L’atelier", "/#services"],["Réalisations","/realisations"],["Véhicules","/vehicules-occasion"],["Contact","/contact"]] : links

  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 36)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); button.current?.focus() }
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("keydown", onKey)
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey) }
  }, [])
  return <>
    <a className="vc-skip" href={inside ? "#contenu" : "#services"}>Aller au contenu</a>
    <header className={`vc-nav ${inside || solid || open ? "vc-nav-solid" : ""}`}>
      <nav className="vc-nav-inner" aria-label="Navigation principale">
        <Wordmark inside={inside} />
        <div className="vc-nav-links">
          {menu.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </div>
        <a className="vc-nav-cta" href={inside ? "/devis-carrosserie#contact" : "#contact"} onClick={() => setOpen(false)}>Demander un devis <ArrowUpRight size={17} /></a>
        <button ref={button} className="vc-menu-toggle" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-controls="vc-mobile-menu" aria-expanded={open} onClick={() => setOpen(v => !v)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div id="vc-mobile-menu" className="vc-mobile-menu">
        {menu.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={20} /></a>)}
        <a className="vc-button vc-primary" href={phone} onClick={() => setOpen(false)}><Phone size={17} /> Appeler l’atelier</a>
      </div>}
      <motion.div className="vc-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </header>
  </>
}

function Opening() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: total } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const camera = useTransform(total, [0,.48], [0,1])
  const scrollYProgress = useTransform(total, [.54,1], [0,1])
  const [intro, setIntro] = useState(true)
  useEffect(() => {
    setIntro(total.get() < .30)
    setFinished(scrollYProgress.get() >= .88)
  }, [total,scrollYProgress])
  useMotionValueEvent(total, "change", progress => setIntro(progress < .30))
  // A single camera for both registered images keeps the car still at the seam.
  const scale = useTransform(scrollYProgress, [0, .8, 1], [1, 1.13, 1.145])
  const color = useTransform(scrollYProgress, [0, .42, .95], ["#dad4cc", "#efae7e", "#ffffff"])
  const sweep = useTransform(scrollYProgress, [0, .14, .78, .88, 1], [-9, 23, 96, 109, 109])
  const mobileSweep = useTransform(scrollYProgress, [0, .78, .88, 1], [-9, 96, 109, 109])
  const edge = useMotionTemplate`${sweep}%`
  const portraitEdge = useMotionTemplate`${mobileSweep}%`
  const sheen = useTransform(scrollYProgress, [0, .12, .74, .88], [0, .85, .85, 0])
  const [unavailable, setUnavailable] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [finished, setFinished] = useState(false)
  useMotionValueEvent(scrollYProgress, "change", progress => setFinished(progress >= .88))
  const sticky = useRef<HTMLDivElement>(null)
  function showRestoration() {
    if (!ref.current || !sticky.current) return
    const scene = ref.current.getBoundingClientRect()
    const offset = scene.top + (scene.height - sticky.current.offsetHeight) * (finished ? .52 : 1)
    window.scrollBy({ top: offset, behavior: "smooth" })
  }
  return <section ref={ref} id="accueil" className="vc-hero">
    <div className="vc-hero-sticky" ref={sticky}>
      <Studio camera={camera} intro={intro} />
      <div className="vc-restoration" data-active={!intro}>
      <motion.div className="vc-hero-image" style={reduce ? undefined : { scale }}>
        <Image src="/editorial/hero.webp" alt="Simulation de la remise en état d’un coupé graphite" fill priority unoptimized className="vc-hero-photo" onLoad={() => setLoaded(true)} />
        {!unavailable && <motion.div aria-hidden="true" className="vc-repair"
          style={{ "--reveal": edge, "--portrait-reveal": portraitEdge } as MotionStyle}>
          <div className={loaded ? "vc-impact vc-impact-ready" : "vc-impact"}>
            <Image src="/editorial/hero-before.webp" alt="" fill loading="eager" fetchPriority="low" unoptimized className="vc-hero-photo" onError={() => setUnavailable(true)} />
          </div>
          {loaded && <motion.div className="vc-reflection" style={{ opacity: sheen }} />}
        </motion.div>}
      </motion.div>
      <div className="vc-hero-shade" />
      <div className="vc-container vc-hero-content">
        <div className="vc-hero-copy">
          <div className="vc-kicker vc-hero-reveal"><span /> Avant / Après</div>
          <h2 className="vc-hero-title"><span>Retrouver</span><motion.span style={reduce ? undefined : {color}}><em>l’éclat d’origine.</em></motion.span></h2>
          <p className="vc-hero-reveal vc-instructions">Du phare cassé à la dernière couche de vernis, faites défiler pour découvrir le résultat.</p>
          <div className="vc-hero-actions vc-hero-reveal">
            <a className="vc-button vc-primary" href="#contact">Demander un devis <ArrowUpRight size={19} /></a>
            <a className="vc-text-link vc-light" href="#services">Découvrir l’atelier <ArrowDown size={17} /></a>
          </div>
        </div>
        <div className="vc-hero-foot">
          <button type="button" className="vc-scroll-cue" onClick={showRestoration} hidden={unavailable || !loaded}>
            <span className="vc-scroll-line" aria-hidden="true" /> {finished ? "Revoir les dégâts" : "Voir la transformation"}
          </button>
          <span className="vc-image-caption">Simulation de réparation</span>
          <a href={phone} className="vc-hero-phone">07 77 73 46 64 <ArrowUpRight size={15} /></a>
        </div>
      </div>
      </div>
    </div>
    <div id="transformation" className="vc-anchor" />
  </section>
}

export function Compare({ item, detail = false }: { item: Realisation; detail?: boolean }) {
  const [position, setPosition] = useState(50)
  return <article className="vc-comparison">
    <div className="vc-comparison-photo">
      <Image src={item.image_apres_url} alt={`${item.titre} — après`} fill sizes="(max-width: 760px) 100vw, 50vw" className="vc-object" />
      <div className="vc-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image src={item.image_avant_url} alt={`${item.titre} — avant`} fill sizes="(max-width: 760px) 100vw, 50vw" className="vc-object" />
      </div>
      <span className="vc-compare-label vc-before-label">Avant</span><span className="vc-compare-label vc-after-label">Après</span>
      <div className="vc-compare-line" style={{ left: `${position}%` }} aria-hidden="true"><div><MoveHorizontal size={22} /></div></div>
      <input className="vc-compare-input" type="range" min="0" max="100" step="1" value={position} onChange={(e) => setPosition(Number(e.target.value))} aria-label={`Comparer avant et après : ${item.titre}`} />
    </div>
    {!detail && <div className="vc-comparison-copy"><h3><a href={projectPath(item.id)}><Ink>{item.titre}</Ink> <ArrowUpRight className="inline" size={21}/></a></h3></div>}
  </article>
}

export function Gallery({items}: {items: Realisation[]}) {
  if (!items.length) return null
  return <section id="galerie" className="vc-section vc-gallery vc-paper">
    <div className="vc-container">
      <div className="vc-section-top">
        <div><p className="vc-kicker"><span /> Réalisations</p><h2 className="vc-heading"><Ink>Les <em>réparations.</em></Ink></h2></div>
        <div className="vc-section-intro"><p>Faites glisser le curseur pour observer la transformation sur les véhicules confiés à l’atelier.</p><a className="vc-text-link" href="/realisations">Toutes les réalisations <ArrowUpRight size={17}/></a></div>
      </div>
      {items.length > 0 && <div className="vc-gallery-grid">{items.map(item => <Compare item={item} key={item.id} />)}</div>}
    </div>
  </section>
}

export function Vehicle({ item, inside = false }: { item: Vehicule; inside?: boolean }) {
  const [index, setIndex] = useState(0)
  const images = item.image_urls ?? []
  const total = images.length
  const name = `${item.marque} ${item.modele}`
  const current = index % Math.max(total, 1)
  return <article className="vc-vehicle">
    <div className="vc-vehicle-photo">
      {total ? <Image src={images[current]} alt={`${name} — photo ${current + 1}`} fill sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 33vw" className="vc-object" /> : <span className="vc-no-image">Photo à venir</span>}
      {item.vendu && <span className="vc-sold">Vendu</span>}
      {total > 1 && <div className="vc-vehicle-controls">
        <button aria-label={`Photo précédente de ${name}`} onClick={() => setIndex((current - 1 + total) % total)}><ChevronLeft size={18} /></button>
        <span aria-live="polite">{current + 1} / {total}</span>
        <button aria-label={`Photo suivante de ${name}`} onClick={() => setIndex((current + 1) % total)}><ChevronRight size={18} /></button>
      </div>}
    </div>
    <div className="vc-vehicle-copy"><h3><Ink>{name}</Ink></h3><p>{item.annee} · {item.kilometrage.toLocaleString("fr-FR")} km · {item.carburant}</p>
      {item.information && <p>{item.information}</p>}
      <div><strong>{item.prix.toLocaleString("fr-FR")} €</strong>{!item.vendu && <a className="vc-text-link" href={inside ? "/contact#contact" : "#contact"}>Se renseigner <ArrowUpRight size={17} /></a>}</div>
    </div>
  </article>
}

function Stock({stock}: {stock: Vehicule[] | null}) {
  const items = stock?.slice(0,6) ?? []
  return <section id="achat-vente" className="vc-stock vc-paper">
    <Drive />
    <div className="vc-container">
      <div className="vc-market">
        <h3><Ink>Quel modèle</Ink><br/><Ink late><em>cherchez-vous ?</em></Ink></h3>
        <div>
          <p>Indiquez-nous vos critères et votre budget. Nos véhicules d’occasion sont contrôlés et garantis. Vous souhaitez vendre le vôtre ? Nous estimons aussi sa valeur de reprise.</p>
          <a href="/vehicules-occasion" className="vc-text-link">Véhicules et reprise <ArrowUpRight size={18}/></a>
        </div>
      </div>
      {stock === null && <div className="vc-state" role="status">Le catalogue est momentanément indisponible. <a href={phone}>Appelez-nous pour connaître les véhicules disponibles.</a></div>}
      {items.length > 0 && <div className="vc-stock-grid">{items.map(item => <Vehicle key={item.id} item={item} />)}</div>}
    </div>
  </section>
}

export function Contact() {
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending) return
    const form = e.currentTarget
    const fields = new FormData(form)
    setSending(true); setError("")
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: fields.get("name"), phone: fields.get("phone"), email: fields.get("email"), message: fields.get("message"), website: fields.get("website") }) })
      if (res.status === 429) { setError("Merci de patienter quelques minutes ou de nous appeler au 07 77 73 46 64."); return }
      if (!res.ok) throw new Error("Échec")
      form.reset(); setSent(true)
    } catch { setError("Impossible d’envoyer votre message. Réessayez ou appelez-nous directement.") }
    finally { setSending(false) }
  }
  return <section id="contact" className="vc-section vc-contact">
    <div className="vc-container vc-contact-grid">
      <div>
        <p className="vc-kicker"><span /> Contact & devis</p>
        <h2 className="vc-heading"><Ink>Parlons de</Ink><br /><Ink late><em>votre voiture.</em></Ink></h2>
        <p className="vc-contact-lead">Pour un devis gratuit, envoyez-nous la marque et le modèle de votre voiture. Vous pouvez aussi joindre vos photos sur WhatsApp.</p>
        <div className="vc-contact-info">
          <a href={phone} className="vc-contact-phone">07 77 73 46 64 <ArrowUpRight size={22} /></a>
          <a href="tel:0668602236">06 68 60 22 36</a>
          <a href="mailto:venycar69@gmail.com">venycar69@gmail.com</a>
          <a href={workshop.map} target="_blank" rel="noreferrer" className="vc-address"><MapPin size={20} /> <span>{workshop.street}<br />{workshop.postcode} {workshop.town}</span><ArrowUpRight size={17} /></a>
          <p>{hours}<br />Fermé le samedi</p>
        </div>
        <a className="vc-text-link vc-light" href={whatsapp} target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp <ArrowUpRight size={18} /></a>
      </div>
      <div className="vc-contact-form">
        {sent ? <div role="status" className="vc-success"><Check size={38} /><h3><Ink>Demande reçue.</Ink></h3><p>Nous vous répondrons dans les plus brefs délais.</p><button className="vc-button vc-primary" onClick={() => setSent(false)}>Envoyer un autre message <ArrowRight size={18} /></button></div> :
          <form onSubmit={submit}>
            <h3><Ink>Demander <em>un devis.</em></Ink></h3>
            <div hidden><input aria-hidden="true" tabIndex={-1} autoComplete="off" name="website" /></div>
            <label htmlFor="vc-name">Nom complet</label><input id="vc-name" name="name" autoComplete="name" maxLength={200} placeholder="Votre nom" required />
            <label htmlFor="vc-tel">Téléphone</label><input id="vc-tel" name="phone" type="tel" autoComplete="tel" maxLength={50} placeholder="06 00 00 00 00" required />
            <label htmlFor="vc-email">Email (facultatif)</label><input id="vc-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="Pour recevoir une confirmation" />
            <label htmlFor="vc-message">Votre demande</label><textarea id="vc-message" name="message" rows={4} maxLength={8000} placeholder="Marque, modèle, nature de l’intervention…" required />
            {error && <p className="vc-error" role="alert">{error}</p>}
            <button type="submit" className="vc-button vc-primary" disabled={sending}>{sending ? "Envoi en cours…" : "Envoyer ma demande"} <ArrowUpRight size={19} /></button>
          </form>}
      </div>
    </div>
  </section>
}

export function Footer({inside = false}: {inside?: boolean}) {
  return <footer className="vc-footer">{!inside && <Signature />}<div className="vc-container">
    <nav aria-label="Toutes les pages" className="vc-directory">
      {slugs.map(slug => <a key={slug} href={"/" + slug}>{directory[slug]} <ArrowUpRight size={15}/></a>)}
      <a href={workshop.reviews} target="_blank" rel="noopener noreferrer">Donner un avis Google <ArrowUpRight size={15}/></a>
    </nav>
    <div className="vc-footer-main"><Wordmark inside={inside} /><p>Carrosserie & peinture automobile<br />Saint-Genis-Laval, Rhône</p><a className="vc-text-link vc-light" href={inside ? "#contenu" : "#accueil"}>Retour en haut <ArrowUpRight size={17} /></a></div>
    <div className="vc-footer-bottom"><span>© {new Date().getFullYear()} Veny Cars</span><span>Photos d’illustration · Pexels · <a className="underline" href="/studio/credits.txt">Renault Master © Alexander Migl (adapté, CC BY-SA 4.0)</a> — Simulation avant/après générée par IA</span></div>
  </div></footer>
}

export default function PremiumHome({work, stock}: {work: Realisation[]; stock: Vehicule[] | null}) {
  return <div className={`vc-site ${display.variable}`}>
    <Nav />
    <main>
      <Opening /><Gallery items={work} />
      <Services /><Insurance /><Stock stock={stock} /><Contact />
    </main>
    <Footer />
  </div>
}

export function Inside({children}: {children: React.ReactNode}) {
  return <div className={`vc-site vc-inside ${display.variable}`}>
    <Nav inside />
    <main id="contenu">{children}</main>
    <Footer inside />
  </div>
}
