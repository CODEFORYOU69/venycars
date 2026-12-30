import Image from "next/image"
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react"
import { notFound } from "next/navigation"
import { Contact, Gallery, Inside, Vehicle } from "@/components/premium-home"
import { Ink } from "@/components/atelier"
import { pageMetadata, StructuredData } from "@/components/seo"
import { guides } from "@/lib/guides"
import { projects, cars } from "@/lib/public-catalog"
import { directory, slugs, type Slug, workshop, hours } from "@/lib/workshop"
import "../premium.css"
import "../studio.css"
import "../atelier.css"
import "../guide.css"

export const revalidate = 300
export const dynamicParams = false
export const generateStaticParams = () => slugs.map(slug => ({slug}))
type Props = { params: {slug: Slug} }
export function generateMetadata({params:{slug}}:Props) {
  if (!slugs.includes(slug)) notFound()
  const guide = guides[slug]
  return pageMetadata("/" + slug, guide.title + " | Veny Cars", guide.intro)
}

async function Inventory() {
  const stock = await cars()
  return <section id="selection" className="vc-section vc-container">
    <h2 className="vc-heading"><Ink>La <em>sélection.</em></Ink></h2>
    {stock?.length ? <div className="vc-stock-grid">{stock.map(item => <Vehicle key={item.id} item={item} inside />)}</div> :
      <p className="vc-state">Pour connaître les disponibilités de l’atelier, <a href={"tel:" + workshop.phone}>appelez Veny Cars</a> ou <a href="/contact#contact">indiquez vos critères</a>.</p>}
  </section>
}

export default async function GuidePage({params:{slug}}: Props) {
  if (!slugs.includes(slug)) notFound()
  const guide = guides[slug]
  const contact = slug === "contact"
  const quote = slug === "devis-carrosserie"
  const stock = slug === "vehicules-occasion"
  const work = slug === "realisations" ? await projects() : []
  const action = contact ? [workshop.map, "Ouvrir l’itinéraire"] : quote ? ["#contact", "Remplir ma demande"] :
    stock ? ["#selection","Voir la sélection"] : slug === "realisations" ?
    [work?.length ? "#galerie" : "#conseils", work?.length ? "Voir les réparations" : "Observer les finitions"] :
    ["/devis-carrosserie", "Demander un devis"]
  return <Inside>
    <StructuredData slug={slug} />
    <article>
      <header className={`vc-guide-hero photo-${guide.photo}`}>
        <div className="vc-guide-media">
          <Image src={`/studio/${guide.photo}.webp`} alt="" fill unoptimized priority className="vc-object" />
        </div>
        <div className="vc-container vc-guide-copy">
          <nav aria-label="Fil d’Ariane"><a href="/">Veny Cars</a><span>/</span>{directory[slug]}</nav>
          <h1>{guide.headline[0]}<br/><em>{guide.headline[1]}</em></h1>
          <p>{guide.intro}</p>
          <a className="vc-button vc-primary" href={action[0]}>{action[1]}{action[0].startsWith("#") ? <ArrowDown size={18}/> : <ArrowUpRight size={18}/>}</a>
        </div>
      </header>
      {(contact || quote) && <Contact />}
      <div className="vc-paper">
        {stock && <Inventory />}
        {!!work?.length && <Gallery items={work}/>}
        <section className="vc-container vc-guide-body" id="conseils">
          <div>
            <p className="vc-kicker"><span /> Saint-Genis-Laval · 69</p>
            <h2 className="vc-heading"><Ink>{guide.focus}</Ink></h2>
          </div>
          <div>
            {guide.notes.map(([title,text],i) => <div key={title} className="vc-guide-note">
              <small>0{i+1}</small><div><h3><Ink>{title}</Ink></h3><p>{text}</p></div>
            </div>)}
          </div>
        </section>
        <section className="vc-container vc-guide-body vc-faq">
          <h2 className="vc-heading"><Ink>Vos <em>questions.</em></Ink></h2>
          <div>{guide.questions.map(([q,a]) => <details key={q}><summary>{q}<Plus size={20} aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
        </section>
      </div>
      <aside className="vc-container vc-next">
        <div>
          <p className="vc-kicker"><span/> À l’atelier</p>
          {guide.related.map(key => <a key={key} href={"/"+key}>{directory[key]}<ArrowUpRight size={24}/></a>)}
        </div>
        <div>
          <p>{workshop.street}<br/>{workshop.postcode} {workshop.town}</p>
          <p>{hours}<br/>Fermé le samedi</p>
          <a href={"tel:" + workshop.phone} className="vc-text-link">Appeler le 07 77 73 46 64 <ArrowUpRight size={17}/></a>
        </div>
      </aside>
    </article>
  </Inside>
}
