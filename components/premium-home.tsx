"use client"

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import Image from "next/image"
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Menu, X, Phone, MapPin, MoveHorizontal } from "lucide-react"
import { motion, useMotionTemplate, useMotionValueEvent, type MotionStyle, useReducedMotion, useScroll, useTransform } from "motion/react"
import { getRealisations, type Realisation } from "@/lib/realisations"
import { getVehiculesDisponibles, type Vehicule } from "@/lib/vehicules"

const links = [
  ["Expertises", "#services"], ["Réalisations", "#galerie"],
  ["Assurance", "#loi-hamon"], ["Véhicules", "#achat-vente"], ["Contact", "#contact"],
] as const
const phone = "tel:0777734664"
const whatsapp = "https://wa.me/33777734664"

function Wordmark() {
  return <a className="vc-wordmark" href="#accueil" aria-label="Veny Cars — accueil">VENY<span>CARS</span><i aria-hidden="true" /></a>
}

function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll()
  const reduce = useReducedMotion()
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
    <a className="vc-skip" href="#services">Aller au contenu</a>
    <header className={`vc-nav ${solid || open ? "vc-nav-solid" : ""}`}>
      <nav className="vc-nav-inner" aria-label="Navigation principale">
        <Wordmark />
        <div className="vc-nav-links">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </div>
        <a className="vc-nav-cta" href="#contact">Prendre rendez-vous <ArrowUpRight size={17} /></a>
        <button ref={button} className="vc-menu-toggle" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-controls="vc-mobile-menu" aria-expanded={open} onClick={() => setOpen(v => !v)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div id="vc-mobile-menu" className="vc-mobile-menu">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={20} /></a>)}
        <a className="vc-button vc-primary" href={phone} onClick={() => setOpen(false)}><Phone size={17} /> Appeler l’atelier</a>
      </div>}
      {!reduce && <motion.div className="vc-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />}
    </header>
  </>
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={false}
    whileInView={reduce ? undefined : { y: [18, 0], opacity: [0.7, 1] }}
    viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>
}

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  // A single camera for both registered images keeps the car still at the seam.
  const scale = useTransform(scrollYProgress, [0, .8, 1], [1, 1.13, 1.145])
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
    const offset = finished ? scene.top : scene.bottom - sticky.current.offsetHeight
    window.scrollBy({ top: offset, behavior: "smooth" })
  }
  return <section ref={ref} id="accueil" className="vc-hero">
    <div className="vc-hero-sticky" ref={sticky}>
      <motion.div className="vc-hero-image" style={reduce ? undefined : { scale }}>
        <Image src="/editorial/hero.webp" alt="Simulation de la remise en état d’un coupé graphite" fill priority unoptimized className="vc-hero-photo" onLoad={() => setLoaded(true)} />
        {!unavailable && <motion.div aria-hidden="true" className="vc-repair"
          style={{ "--reveal": edge, "--portrait-reveal": portraitEdge } as MotionStyle}>
          <div className={loaded ? "vc-impact vc-impact-ready" : "vc-impact"}>
            <Image src="/editorial/hero-before.webp" alt="" fill priority unoptimized className="vc-hero-photo" onError={() => setUnavailable(true)} />
          </div>
          {loaded && <motion.div className="vc-reflection" style={{ opacity: sheen }} />}
        </motion.div>}
      </motion.div>
      <div className="vc-hero-shade" />
      <div className="vc-container vc-hero-content">
        <div className="vc-hero-copy">
          <div className="vc-kicker vc-hero-reveal"><span /> Carrosserie · Peinture · Vitrage</div>
          <h1 className="vc-hero-title"><span>Retrouvez</span><span>l’éclat d’origine.</span></h1>
          <p className="vc-hero-reveal">Votre carrossier indépendant à Saint-Genis-Laval. Du premier impact à la dernière finition.</p>
          <div className="vc-hero-actions vc-hero-reveal">
            <a className="vc-button vc-primary" href="#contact">Demander un devis <ArrowUpRight size={19} /></a>
            <a className="vc-text-link vc-light" href="#services">Découvrir l’atelier <ArrowDown size={17} /></a>
          </div>
        </div>
        <div className="vc-hero-foot">
          <button type="button" className="vc-scroll-cue" onClick={showRestoration} hidden={unavailable || !loaded}>
            <span className="vc-scroll-line" aria-hidden="true" /> {finished ? "Revoir les dégâts" : "Voir la transformation"}
          </button>
          <span className="vc-image-caption">Visuel d’illustration</span>
          <a href={phone} className="vc-hero-phone">07 77 73 46 64 <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </div>
  </section>
}

function ZoomVisual({ src, alt, className = "", children }: { src: string; alt: string; className?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.035, 1.22])
  const y = useTransform(scrollYProgress, [0, 1], ["-2%", "2%"])
  return <div ref={ref} className={`vc-zoom ${className}`}>
    <motion.div className="vc-zoom-image" style={reduce ? undefined : { scale, y }}>
      <Image src={src} alt={alt} fill sizes="(max-width: 760px) 100vw, 65vw" className="vc-object" />
    </motion.div>
    {children}
  </div>
}

const services = [
  { title: "Carrosserie", text: "Débosselage, redressage, remplacement d’éléments et remise en état après un choc.", href: "#contact" },
  { title: "Peinture automobile", text: "Retouches, peinture partielle ou complète, recherche de teinte et finitions soignées.", href: "#contact" },
  { title: "Vitrage & pare-brise", text: "Réparation ou remplacement du pare-brise, des vitres latérales et de la lunette arrière.", href: "#contact" },
  { title: "Achat & vente", text: "Véhicules d’occasion sélectionnés et contrôlés. Reprise de votre véhicule possible.", href: "#achat-vente" },
]

function Services() {
  return <section id="services" className="vc-services vc-section vc-paper">
    <div className="vc-container">
      <div className="vc-section-top">
        <div><p className="vc-kicker"><span /> Nos expertises</p><Reveal><h2 className="vc-heading">Un impact.<br />Un nouveau départ.</h2></Reveal></div>
        <Reveal className="vc-section-intro"><p>Une carrosserie mérite la même attention à chaque étape, qu’il s’agisse d’une rayure ou d’une remise en état complète.</p><a className="vc-text-link" href="#contact">Parlons de votre véhicule <ArrowUpRight size={18} /></a></Reveal>
      </div>
      <div className="vc-expertise-grid">
        <ZoomVisual src="/editorial/paint.webp" alt="Illustration d’un peintre automobile en cabine de peinture" className="vc-paint-visual">
          <span className="vc-photo-note">Visuel d’illustration</span>
        </ZoomVisual>
        <div className="vc-service-list">
          {services.map(service => <Reveal key={service.title}><a className="vc-service-row" href={service.href}>
            <div><h3>{service.title}</h3><p>{service.text}</p></div><ArrowUpRight size={23} />
          </a></Reveal>)}
        </div>
      </div>
    </div>
  </section>
}

function DetailScene() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.38])
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-7%"])
  const y = useTransform(scrollYProgress, [0, 1], [24, -45])
  return <section ref={ref} className="vc-detail-scene" aria-label="La finition automobile">
    <div className="vc-detail-sticky">
      <motion.div className="vc-detail-image" style={reduce ? undefined : { scale, x }}>
        <Image src="/editorial/detail.webp" alt="Détail illustratif d’une aile et de la peinture métallisée d’un véhicule" fill sizes="(max-width: 650px) 1300px, 100vw" className="vc-object" />
      </motion.div>
      <div className="vc-detail-shade" />
      <motion.div className="vc-container vc-detail-content" style={reduce ? undefined : { y }}>
        <p className="vc-kicker"><span /> La finition</p>
        <h2 className="vc-heading">Tout se joue<br />dans le détail.</h2>
        <p>Les lignes, la teinte, les reflets. Redonner au véhicule une carrosserie dont chaque détail compte.</p>
        <a href="#galerie" className="vc-text-link vc-light">Voir nos réalisations <ArrowDown size={17} /></a>
      </motion.div>
      <span className="vc-detail-caption vc-image-caption">Visuel d’illustration</span>
    </div>
  </section>
}

function Compare({ item }: { item: Realisation }) {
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
    <div className="vc-comparison-copy"><h3>{item.titre}</h3>{item.information && <p>{item.information}</p>}</div>
  </article>
}

function Gallery() {
  const [items, setItems] = useState<Realisation[]>([])
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
  useEffect(() => {
    let active = true
    getRealisations().then(data => { if (active) { setItems(data); setStatus("ready") } }).catch(() => { if (active) setStatus("error") })
    return () => { active = false }
  }, [])
  return <section id="galerie" className="vc-section vc-gallery vc-paper">
    <div className="vc-container">
      <div className="vc-section-top">
        <div><p className="vc-kicker"><span /> Réalisations</p><Reveal><h2 className="vc-heading">Avant.<br />Après.</h2></Reveal></div>
        <div className="vc-section-intro"><p>Faites glisser le curseur pour observer la transformation sur les véhicules confiés à l’atelier.</p></div>
      </div>
      {status === "loading" && <div className="vc-state" role="status">Chargement des réalisations…</div>}
      {status === "error" && <div className="vc-state" role="status">Les réalisations sont momentanément indisponibles. <a href="#contact">Contactez l’atelier.</a></div>}
      {status === "ready" && items.length === 0 && <div className="vc-state">Les prochaines réalisations seront publiées ici. <a href="#contact">Parlons de votre projet.</a></div>}
      {items.length > 0 && <div className="vc-gallery-grid">{items.map(item => <Compare item={item} key={item.id} />)}</div>}
    </div>
  </section>
}

function Insurance() {
  return <section id="loi-hamon" className="vc-insurance">
    <div className="vc-container vc-insurance-grid">
      <div>
        <p className="vc-kicker"><span /> Sinistre & assurance</p>
        <Reveal><h2 className="vc-heading">Votre voiture.<br />Votre choix.</h2></Reveal>
        <p className="vc-insurance-desc">Vous avez le libre choix de votre réparateur. Contactez-nous pour échanger sur votre sinistre et les conditions de prise en charge.</p>
      </div>
      <div className="vc-insurance-offer">
        <p>Franchise offerte jusqu’à</p><div className="vc-offer-amount">300<span>€</span></div>
        <p>Pour les sinistres pris en charge par l’assurance. Conditions à confirmer avec l’atelier.</p>
        <a href="#contact" className="vc-button vc-primary">Nous parler de votre sinistre <ArrowUpRight size={18} /></a>
      </div>
    </div>
  </section>
}

function Vehicle({ item }: { item: Vehicule }) {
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
    <div className="vc-vehicle-copy"><h3>{name}</h3><p>{item.annee} · {item.kilometrage.toLocaleString("fr-FR")} km · {item.carburant}</p>
      {item.information && <p>{item.information}</p>}
      <div><strong>{item.prix.toLocaleString("fr-FR")} €</strong>{!item.vendu && <a className="vc-text-link" href="#contact">Se renseigner <ArrowUpRight size={17} /></a>}</div>
    </div>
  </article>
}

function Stock() {
  const [items, setItems] = useState<Vehicule[]>([])
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
  useEffect(() => {
    let active = true
    getVehiculesDisponibles().then(data => { if (active) { setItems(data); setStatus("ready") } }).catch(() => { if (active) setStatus("error") })
    return () => { active = false }
  }, [])
  return <section id="achat-vente" className="vc-section vc-stock vc-paper">
    <div className="vc-container">
      <div className="vc-section-top">
        <div><p className="vc-kicker"><span /> Achat & vente</p><Reveal><h2 className="vc-heading">Une nouvelle route.</h2></Reveal></div>
        <div className="vc-section-intro"><p>Découvrez notre sélection de véhicules d’occasion ou demandez une estimation de reprise.</p><a href="#contact" className="vc-text-link">Demander une estimation <ArrowUpRight size={18} /></a></div>
      </div>
      <div className="vc-stock-benefits"><span><Check size={17} /> Véhicules contrôlés</span><span><Check size={17} /> Garantie incluse</span><span><Check size={17} /> Reprise possible</span></div>
      {status === "loading" && <div className="vc-state" role="status">Chargement des véhicules…</div>}
      {status === "error" && <div className="vc-state" role="status">Le catalogue est momentanément indisponible. <a href={phone}>Appelez-nous pour connaître les véhicules disponibles.</a></div>}
      {status === "ready" && items.length === 0 && <div className="vc-state">Aucun véhicule publié pour le moment. <a href="#contact">Contactez-nous pour les prochaines disponibilités.</a></div>}
      {items.length > 0 && <div className="vc-stock-grid">{items.map(item => <Vehicle key={item.id} item={item} />)}</div>}
    </div>
  </section>
}

function Contact() {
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
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: fields.get("name"), phone: fields.get("phone"), email: fields.get("email"), message: fields.get("message") }) })
      if (!res.ok) throw new Error("Échec")
      form.reset(); setSent(true)
    } catch { setError("Impossible d’envoyer votre message. Réessayez ou appelez-nous directement.") }
    finally { setSending(false) }
  }
  return <section id="contact" className="vc-section vc-contact">
    <div className="vc-container vc-contact-grid">
      <div>
        <p className="vc-kicker"><span /> Contact & devis</p>
        <Reveal><h2 className="vc-heading">Parlons de<br />votre voiture.</h2></Reveal>
        <p className="vc-contact-lead">Décrivez-nous votre besoin. Nous vous accompagnons pour un devis gratuit ou un rendez-vous à l’atelier.</p>
        <div className="vc-contact-info">
          <a href={phone} className="vc-contact-phone">07 77 73 46 64 <ArrowUpRight size={22} /></a>
          <a href="tel:0668602236">06 68 60 22 36</a>
          <a href="mailto:venycar69@gmail.com">venycar69@gmail.com</a>
          <a href="https://www.google.com/maps/search/?api=1&query=1+chemin+des+Platanes+69230+Saint-Genis-Laval" target="_blank" rel="noreferrer" className="vc-address"><MapPin size={20} /> <span>1 chemin des Platanes<br />69230 Saint-Genis-Laval</span><ArrowUpRight size={17} /></a>
          <p>Lundi – vendredi : 8h30 – 18h30<br />Samedi : sur rendez-vous</p>
        </div>
        <a className="vc-text-link vc-light" href={whatsapp} target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp <ArrowUpRight size={18} /></a>
      </div>
      <div className="vc-contact-form">
        {sent ? <div role="status" className="vc-success"><Check size={38} /><h3>Message envoyé.</h3><p>Nous vous répondrons dans les plus brefs délais.</p><button className="vc-button vc-primary" onClick={() => setSent(false)}>Envoyer un autre message <ArrowRight size={18} /></button></div> :
          <form onSubmit={submit}>
            <h3>Demander un devis</h3>
            <label htmlFor="vc-name">Nom complet</label><input id="vc-name" name="name" autoComplete="name" maxLength={200} placeholder="Votre nom" required />
            <label htmlFor="vc-tel">Téléphone</label><input id="vc-tel" name="phone" type="tel" autoComplete="tel" maxLength={50} placeholder="06 00 00 00 00" required />
            <label htmlFor="vc-email">Email (facultatif)</label><input id="vc-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="vous@exemple.fr" />
            <label htmlFor="vc-message">Votre demande</label><textarea id="vc-message" name="message" rows={4} maxLength={8000} placeholder="Marque, modèle, nature de l’intervention…" required />
            {error && <p className="vc-error" role="alert">{error}</p>}
            <button type="submit" className="vc-button vc-primary" disabled={sending}>{sending ? "Envoi en cours…" : "Envoyer ma demande"} <ArrowUpRight size={19} /></button>
          </form>}
      </div>
    </div>
  </section>
}

function Footer() {
  return <footer className="vc-footer"><div className="vc-container">
    <div className="vc-footer-main"><Wordmark /><p>Carrosserie & peinture automobile<br />Saint-Genis-Laval, Rhône</p><a className="vc-text-link vc-light" href="#accueil">Retour en haut <ArrowUpRight size={17} /></a></div>
    <div className="vc-footer-bottom"><span>© {new Date().getFullYear()} Veny Cars</span><span>Visuels éditoriaux illustratifs ; réalisations et stock issus de l’atelier.</span></div>
  </div></footer>
}

export default function PremiumHome() {
  return <div className="vc-site">
    <Nav />
    <main>
      <Hero /><Services /><DetailScene /><Gallery /><Insurance /><Stock /><Contact />
    </main>
    <Footer />
  </div>
}
