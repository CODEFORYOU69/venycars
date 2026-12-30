import PremiumHome from "@/components/premium-home"
import { pageMetadata, StructuredData } from "@/components/seo"
import { projects, cars } from "@/lib/public-catalog"
import "./premium.css"
import "./studio.css"
import "./atelier.css"
import "./guide.css"

export const revalidate = 300
export const metadata = pageMetadata("/", "Carrosserie à Saint-Genis-Laval (69) | Veny Cars",
  "Carrossier à Saint-Genis-Laval, près de Lyon. Débosselage, peinture et pare-brise. Jusqu’à 300 € de franchise offerte sous conditions. Devis gratuit.")

export default async function Home() {
  const [work, stock] = await Promise.all([projects(), cars()])
  return <>
    <StructuredData />
    <PremiumHome work={work?.slice(0,4) ?? []} stock={stock} />
  </>
}
