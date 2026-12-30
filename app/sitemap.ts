import type { MetadataRoute } from "next"
import { origin, projectPath, slugs } from "@/lib/workshop"
import { projects } from "@/lib/public-catalog"

export const revalidate = 300
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const work = await projects()
  return [
    {url: origin + "/"},
    ...slugs.map(slug => ({ url: origin + "/" + slug })),
    ...(work ?? []).map(item => ({url: origin + projectPath(item.id)})),
  ]
}
