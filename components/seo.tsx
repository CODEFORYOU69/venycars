import type { Metadata } from "next"
import { directory, origin, workshop as shop, type Slug } from "@/lib/workshop"

export function pageMetadata(path: string, title: string, description: string, image = "/partage.jpg"): Metadata {
  const url = origin + path
  const picture = new URL(image, origin).href
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type:"website", siteName:"Veny Cars", locale:"fr_FR", url, title, description, images: [picture] },
    twitter: { card:"summary_large_image", title, description, images:[picture] },
  }
}

const garage = {
  "@type":"AutoBodyShop", "@id":origin + "/#atelier", name:"Veny Cars", url:origin + "/",
  image:origin + "/partage.jpg", telephone:shop.phone, hasMap:shop.map,
  address:{ "@type":"PostalAddress", streetAddress:shop.street, addressLocality:shop.town, postalCode:shop.postcode, addressCountry:"FR" },
  openingHoursSpecification:[{
    "@type":"OpeningHoursSpecification", opens:shop.opens, closes:shop.closes,
    dayOfWeek:["Monday","Tuesday","Wednesday","Thursday","Friday"],
  }],
}

export function StructuredData({ slug, project }: { slug?: Slug; project?: { title:string; path:string } }) {
  const graph: object[] = [garage]
  if (slug) {
    const trail = [["Accueil", "/"], [directory[slug], "/" + slug]]
    if (project) trail.push([project.title, project.path])
    graph.push({"@type":"BreadcrumbList", itemListElement:trail.map(([name, path],i) =>
      ({"@type":"ListItem",position:i+1,name,item:origin + path}))})
    if (!["contact","devis-carrosserie","realisations"].includes(slug)) {
      graph.push({"@type":"Service", name:directory[slug], serviceType:directory[slug],
        url:origin + "/" + slug, areaServed:shop.town, provider:{"@id":garage["@id"]}})
    }
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:
    JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}} />
}
