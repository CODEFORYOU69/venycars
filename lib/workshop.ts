export const origin = "https://www.venycars.fr"
const place = "ChIJQczyMEjp9EcRd7b-f3M3zNI"
export const workshop = {
  street: "2 chemin des Platanes",
  town: "Saint-Genis-Laval",
  postcode: "69230",
  opens: "08:30", closes: "18:00",
  phone: "+33777734664",
  map: `https://www.google.com/maps/dir/?api=1&destination=Veny+Cars+Saint-Genis-Laval&destination_place_id=${place}`,
  reviews: `https://search.google.com/local/writereview?placeid=${place}`,
}
const formatTime = (time: string) => time.replace(/^0/, "").replace(":", " h ").replace(/ 00$/, "")
export const hours = `Du lundi au vendredi de ${formatTime(workshop.opens)} à ${formatTime(workshop.closes)}`
export const directory = {
  carrosserie: "Carrosserie & tôlerie",
  "peinture-automobile": "Peinture automobile",
  debosselage: "Débosselage",
  "reparation-pare-chocs": "Réparation de pare-chocs",
  "pare-brise": "Pare-brise & vitrage",
  "sinistre-assurance": "Sinistre & assurance",
  "vehicules-occasion": "Véhicules d’occasion",
  realisations: "Nos réalisations",
  "devis-carrosserie": "Devis carrosserie",
  contact: "Accès & horaires",
}
export type Slug = keyof typeof directory
export const slugs = Object.keys(directory) as Slug[]
export const projectPath = (id: string) => "/realisations/" + encodeURIComponent(id)
