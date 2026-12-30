import { notFound } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import { Inside, Compare } from "@/components/premium-home"
import { pageMetadata, StructuredData } from "@/components/seo"
import { projects } from "@/lib/public-catalog"
import { projectPath } from "@/lib/workshop"
import "../../premium.css"
import "../../studio.css"
import "../../atelier.css"
import "../../guide.css"

export const revalidate = 300
type Props = {params:{id:string}}
export async function generateStaticParams() {
  return ((await projects()) ?? []).map(({id}) => ({id}))
}
async function findProject(id:string) {
  const work = await projects()
  if (!work) throw new Error("Catalogue indisponible")
  const item = work.find(record => record.id === id)
  if (!item) notFound()
  return item
}
export async function generateMetadata({params:{id}}:Props) {
  const item = await findProject(id)
  return pageMetadata(projectPath(id), item.titre + " | Veny Cars, Saint-Genis-Laval",
    item.information?.slice(0,160) || "Comparez la carrosserie avant et après intervention à l’atelier Veny Cars de Saint-Genis-Laval.")
}
export default async function ProjectPage({params:{id}}:Props) {
  const item = await findProject(id)
  return <Inside>
    <StructuredData slug="realisations" project={{title:item.titre,path:projectPath(id)}}/>
    <article className="vc-paper">
      <div className="vc-container vc-project">
        <nav aria-label="Fil d’Ariane"><a href="/">Veny Cars</a> / <a href="/realisations">Réalisations</a> / {item.titre}</nav>
        <h1 className="vc-heading">{item.titre}</h1>
        <p>Déplacez le curseur pour comparer les photos avant et après le passage à l’atelier de Saint-Genis-Laval.</p>
        <Compare item={item} detail />
        {item.information && <p className="vc-project-info">{item.information}</p>}
        <a className="vc-text-link" href="/devis-carrosserie">Demander un devis pour ma voiture <ArrowUpRight size={18}/></a>
      </div>
    </article>
  </Inside>
}
