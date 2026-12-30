"use client"

import { useRef, type ReactNode } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "motion/react"
import { Statement } from "./studio"

// The type remains readable before hydration and with reduced motion.
export function Ink({ children, late = false }: { children: ReactNode; late?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "end 48%"] })
  const backgroundPosition = useTransform(scrollYProgress, [late ? .14 : 0, late ? 1 : .9], ["100% 50%", "0% 50%"])
  const y = useTransform(scrollYProgress, [0, .85], [18, 0])
  return <motion.span ref={ref} className="vc-ink" style={reduce ? undefined : { backgroundPosition, y }}>{children}</motion.span>
}

const chapters = [
  { title: "Carrosserie", accent: "& tôlerie.", copy: "Une aile enfoncée, une portière rayée ? Nous redressons la tôle et ajustons les éléments de carrosserie après un choc.", src: "polish", alt: "Polissage d’un coupé noir à l’atelier" },
  { title: "Peinture", accent: "& finition.", copy: "De la retouche locale à la peinture complète, nous recherchons la teinte d’origine et travaillons les raccords jusqu’au vernis.", src: "red", alt: "Reflet sur une aile rouge vernie" },
  { title: "Vitrage", accent: "& pare-brise.", copy: "Un impact dans le champ de vision ? Nous examinons le vitrage pour vous proposer une réparation ou un remplacement.", src: "glass", alt: "Gros plan du pare-brise et du rétroviseur" },
]

function Frame({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const {src, alt} = chapters[index]
  const cut = index / chapters.length
  const clipPath = useTransform(progress, [cut - .07, cut + .07], ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"])
  const scale = useTransform(progress, [cut - .07, cut + .41], [1.01, 1.24])
  const y = useTransform(progress, [cut - .07, cut + .41], ["0%", "5%"])
  return <motion.div className="vc-frame" style={index ? { clipPath } : undefined}>
    <motion.div style={{scale, y}}><Image src={`/studio/${src}.webp`} alt={alt} fill unoptimized className="vc-object" /></motion.div>
  </motion.div>
}

export function Services() {
  const track = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({target: track, offset: ["start 53%", "end 53%"]})
  return <section id="services" className="vc-paper vc-craft">
    <Statement />
    <div ref={track} className="vc-chapters">
      <div className="vc-plates" aria-hidden="true">
        {chapters.map((c,i) => <Frame key={c.src} index={i} progress={scrollYProgress} />)}
        <div className="vc-rule"><motion.div style={{scaleX:scrollYProgress}} /></div>
      </div>
      <div className="vc-notes">
        {chapters.map(({title, accent, copy, src, alt}, i) => <article key={src}>
          <div className="vc-inline-plate"><Image src={`/studio/${src}.webp`} alt={alt} fill unoptimized className="vc-object" /></div>
          <div className="vc-note">
            <p className="vc-kicker"><span /> Expertise 0{i+1} / 03</p>
            <h2 className="vc-heading"><Ink>{title}</Ink><br/><Ink late><em>{accent}</em></Ink></h2>
            <p>{copy}</p>
            <a href={["/carrosserie","/peinture-automobile","/pare-brise"][i]} className="vc-text-link">Découvrir la prestation <ArrowUpRight size={17} /></a>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

export function Insurance() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: progress } = useScroll({target: ref, offset:["start end","end start"]})
  const scale = useTransform(progress,[0,1],[1,1.42])
  const x = useTransform(progress,[0,1],["0%","-7%"])
  return <section id="loi-hamon" ref={ref} className="vc-claim">
    <div className="vc-headlamp" aria-hidden="true">
      <motion.div style={reduce ? undefined : { scale,x }}><Image src="/studio/optique.webp" fill unoptimized className="vc-object" alt="" /></motion.div>
    </div>
    <div className="vc-container vc-claim-story">
      <div>
        <p className="vc-kicker"><span /> Sinistre & assurance</p>
        <h2 className="vc-heading"><Ink>Votre voiture.</Ink><br/><Ink late><em>Votre choix.</em></Ink></h2>
        <p>Après un sinistre, vous êtes libre de choisir votre réparateur. Contactez l’atelier pour faire le point sur votre prise en charge.</p>
      </div>
      <div>
        <p className="vc-kicker"><span /> Franchise offerte jusqu’à</p>
        <h3 className="vc-sum"><Ink>300<em> €</em></Ink></h3>
        <p>Pour les sinistres pris en charge par l’assurance. Conditions à confirmer avec l’atelier.</p>
        <a href="/sinistre-assurance" className="vc-button vc-primary">Comprendre la prise en charge <ArrowUpRight size={18}/></a>
      </div>
    </div>
  </section>
}

export function Drive() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: p } = useScroll({target:ref,offset:["start end","end start"]})
  const clipPath = useTransform(p,[0,.46],["inset(0% 24% 0% 24%)","inset(0% 0% 0% 0%)"])
  const x = useTransform(p,[0,1],["8%","-9%"])
  const scale = useTransform(p,[0,.47,1],[1.24,1.04,1.32])
  return <div ref={ref} className="vc-drive">
    <motion.div className="vc-horizon" style={reduce ? undefined : {clipPath}}>
      <motion.div style={reduce ? undefined : {scale,x}}><Image src="/studio/route.webp" alt="Coupé noir en mouvement sur une route de montagne" fill unoptimized className="vc-object" /></motion.div>
    </motion.div>
    <div className="vc-drive-caption">
      <p className="vc-kicker">Véhicules d’occasion</p>
      <h2 className="vc-heading"><Ink>Achat <em>& reprise.</em></Ink></h2>
    </div>
  </div>
}

export function Signature() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const {scrollYProgress:p} = useScroll({target:ref,offset:["start end","end end"]})
  const scale = useTransform(p,[0,1],[1.34,1])
  const y = useTransform(p,[0,1],["16%","0%"])
  const backgroundPosition = useTransform(p,[.2,.96],["100% 50%","0% 50%"])
  return <div ref={ref} className="vc-signature">
    <motion.div className="vc-tail" style={reduce ? undefined : {scale}}><Image src="/studio/night.webp" alt="" className="vc-object" fill unoptimized /></motion.div>
    <a href="#accueil" aria-label="Veny Cars — Retour en haut">
      <motion.span className="vc-ink" style={reduce ? undefined : {y,backgroundPosition}}>Veny <em>Cars</em></motion.span>
    </a>
  </div>
}
