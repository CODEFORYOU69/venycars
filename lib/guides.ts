import { hours, workshop, type Slug } from "./workshop"

type Guide = {
  title: string
  headline: [string, string]
  photo: string
  intro: string
  focus: string
  notes: [string, string][]
  questions: [string, string][]
  related: Slug[]
}

export const guides: Record<Slug, Guide> = {
  carrosserie: {
    title: "Réparation de carrosserie à Saint-Genis-Laval",
    headline: ["Carrosserie", "& tôlerie."], photo: "polish",
    intro: "Une aile enfoncée, une porte qui ferme mal après un choc ? À Saint-Genis-Laval, Veny Cars examine les dégâts et vous explique ce qui peut être redressé ou remplacé.",
    focus: "Réparer ou remplacer ?",
    notes: [
      ["Examiner les jeux", "L’espace entre la porte et l’aile est un bon point de départ. Après un choc, un décalage peut révéler une fixation déplacée. L’examen porte aussi sur les éléments voisins."],
      ["Retrouver la ligne", "Une déformation accessible peut se travailler en tôlerie. Si la pièce est trop atteinte, le devis distingue le remplacement, la dépose et la remise en peinture."],
      ["Contrôler les raccords", "Une fois la pièce ajustée, les reflets permettent de lire la continuité d’une ligne de caisse. Sur un ouvrant, on vérifie aussi l’ouverture et la fermeture."],
    ],
    questions: [
      ["Quelles photos envoyer après un choc ?", "Une vue du côté entier de la voiture, une vue de trois quarts et un gros plan du dégât. Photographiez aussi la jonction des panneaux si elle semble décalée."],
      ["Peut-on chiffrer une réparation sur photo ?", "Les photos permettent un premier échange. Si une fixation ou un élément intérieur est masqué, il faut examiner la voiture avant de confirmer le montant."],
    ],
    related: ["debosselage", "reparation-pare-chocs", "sinistre-assurance"],
  },
  "peinture-automobile": {
    title: "Peinture automobile à Saint-Genis-Laval, Lyon Sud",
    headline: ["Peinture", "automobile."], photo: "red",
    intro: "Pour une rayure sur une portière ou une peinture complète, l’atelier Veny Cars à Saint-Genis-Laval recherche la teinte et prépare le support avant la mise en peinture.",
    focus: "Retrouver la bonne teinte.",
    notes: [
      ["Lire la rayure", "Une trace de frottement et une rayure qui traverse le vernis se ressemblent parfois sur une photo. Un examen à la lumière aide à choisir entre polissage et mise en peinture."],
      ["Comparer les nuances", "Le code couleur du constructeur donne un point de départ. La couleur des panneaux voisins sert de référence pour prendre en compte l’évolution de la peinture."],
      ["Fondre le raccord", "Pour une peinture métallisée, l’orientation des reflets change selon l’angle de vue. L’étendue du raccord se décide en fonction de la teinte et de l’emplacement de la réparation."],
    ],
    questions: [
      ["Faut-il repeindre toute la voiture ?", "Pour une rayure isolée, on privilégie une intervention sur l’élément touché. Un raccord sur une pièce voisine peut être proposé si la différence de nuance risque de se voir."],
      ["De quoi dépend le prix ?", "De la surface à préparer, des éventuelles bosses, du démontage des poignées ou baguettes et du type de finition. Une photo prise à la lumière du jour facilite le premier échange."],
    ],
    related: ["carrosserie","debosselage","realisations"],
  },
  debosselage: {
    title: "Débosselage automobile à Saint-Genis-Laval",
    headline: ["Débosselage", "automobile."], photo: "night",
    intro: "Un coup de portière ou une bosse sur une aile ? Veny Cars examine la profondeur de l’impact et l’état de la peinture à Saint-Genis-Laval.",
    focus: "Une bosse, plusieurs possibilités.",
    notes: [
      ["Observer le reflet", "Une ligne droite qui se déforme dans le reflet de la carrosserie rend une petite bosse plus visible. Une photo en biais complète utilement la vue de face."],
      ["Situer l’impact", "Une bosse au milieu d’un panneau et un pli sur une arête ne se travaillent pas de la même façon. L’accès derrière la tôle et la présence de renforts comptent aussi."],
      ["Préserver la finition", "Si la peinture est intacte, demandez si elle peut être conservée. Quand le film de peinture a craqué, le devis peut inclure une reprise du support et une nouvelle finition."],
    ],
    questions: [
      ["Le débosselage sans peinture est-il possible ?", "La réponse dépend de la souplesse de la tôle, de la forme de l’impact et de l’état du vernis. Faites examiner la pièce avant de retenir cette solution."],
      ["Comment décrire plusieurs impacts ?", "Indiquez les panneaux concernés et le nombre approximatif de bosses par panneau. Pour des impacts de grêle, joignez des vues du toit et du capot."],
    ],
    related: ["carrosserie","peinture-automobile","devis-carrosserie"],
  },
  "reparation-pare-chocs": {
    title: "Réparation de pare-chocs à Saint-Genis-Laval",
    headline: ["Réparation de", "pare-chocs."], photo: "optique",
    intro: "Pare-chocs rayé, fissuré ou décalé après une manœuvre ? À Saint-Genis-Laval, Veny Cars contrôle la surface, les fixations et les éléments voisins avant le devis.",
    focus: "Au-delà de la rayure.",
    notes: [
      ["Frottement", "Une trace de peinture transférée peut masquer une rayure plus profonde. Selon l’état du revêtement, l’intervention va de la finition de surface à la remise en peinture."],
      ["Fissure", "La longueur de la fissure ne suffit pas à décider. Sa position sur le plastique, notamment près d’un ancrage, aide à départager réparation et remplacement."],
      ["Décalage", "Un coin qui se déclipse ou un écart sous le phare peut signaler une patte endommagée. Précisez aussi si un radar de stationnement réagit différemment depuis le choc."],
    ],
    questions: [
      ["Que faut-il photographier ?", "Prenez l’avant ou l’arrière en entier, les angles de chaque côté et la jonction avec l’aile. Ajoutez un gros plan de la fissure ou de la rayure."],
      ["Pourquoi préciser la finition du pare-chocs ?", "Une pièce en plastique grainé, une partie peinte et un insert décoratif demandent des interventions différentes. Le devis tient compte de chaque zone touchée."],
    ],
    related: ["peinture-automobile","carrosserie","sinistre-assurance"],
  },
  "pare-brise": {
    title: "Pare-brise et vitrage à Saint-Genis-Laval",
    headline: ["Pare-brise", "& vitrage."], photo: "glass",
    intro: "Pour un impact sur le pare-brise, une vitre latérale cassée ou une lunette arrière endommagée, contactez Veny Cars à Saint-Genis-Laval.",
    focus: "Identifier le bon vitrage.",
    notes: [
      ["Localiser l’impact", "Précisez le côté du véhicule et la position du dommage par rapport au bord du verre et au champ de vision du conducteur."],
      ["Examiner le verre", "La profondeur, la proximité d’un autre impact et la présence d’une fissure orientent le choix entre réparation de l’impact et remplacement du pare-brise."],
      ["Repérer les équipements", "Un capteur de pluie, une caméra ou un pare-brise chauffant peuvent changer la référence. Une photo de la zone du rétroviseur intérieur aide à identifier la bonne version."],
    ],
    questions: [
      ["Quelles informations donner lors de l’appel ?", "Indiquez la marque, le modèle, l’année et le vitrage touché. Pour une vitre latérale, précisez aussi le côté et la porte concernée."],
      ["Comment connaître le montant à ma charge ?", "Vérifiez la garantie bris de glace et la franchise prévues par votre contrat. L’atelier peut ensuite vous aider à rapprocher ces informations du devis."],
    ],
    related: ["sinistre-assurance","devis-carrosserie","contact"],
  },
  "sinistre-assurance": {
    title: "Sinistre auto et franchise à Saint-Genis-Laval",
    headline: ["Sinistre", "& assurance."], photo: "optique",
    intro: "Après un accident, préparez la réparation avec Veny Cars à Saint-Genis-Laval. Jusqu’à 300 € de franchise offerte pour les dossiers éligibles, sous conditions.",
    focus: "Préparer votre dossier.",
    notes: [
      ["Avant le rendez-vous", "Gardez votre référence de sinistre et les coordonnées de votre assureur à portée de main. Au premier échange, décrivez le choc et les parties concernées."],
      ["Le passage de l’expert", "Si une expertise est prévue, indiquez-nous si une date est fixée ou si un rapport a déjà été établi. L’atelier pourra organiser l’examen du véhicule en conséquence."],
      ["Le reste à charge", "Le montant de votre franchise figure dans votre contrat. Avant de vous engager, faites confirmer par l’atelier les conditions de l’offre et le montant restant à régler."],
    ],
    questions: [
      ["La franchise est-elle toujours offerte ?", "Non. L’offre concerne les sinistres pris en charge par l’assurance, dans la limite de 300 €. Son application est à confirmer avec Veny Cars pour votre dossier."],
      ["Puis-je demander un devis hors assurance ?", "Oui. Indiquez simplement que vous souhaitez un chiffrage à titre personnel. L’atelier examinera les réparations à prévoir."],
    ],
    related: ["carrosserie","pare-brise","devis-carrosserie"],
  },
  "vehicules-occasion": {
    title: "Véhicules d’occasion et reprise à Saint-Genis-Laval",
    headline: ["Véhicules", "d’occasion."], photo: "route",
    intro: "Vous cherchez une occasion dans le sud de Lyon ou souhaitez faire reprendre votre voiture ? Présentez votre projet à l’équipe Veny Cars de Saint-Genis-Laval.",
    focus: "Achat ou reprise ?",
    notes: [
      ["Pour une recherche", "Donnez-nous une fourchette de budget, un kilométrage maximum et les équipements indispensables. Si vous hésitez entre deux modèles, précisez votre usage quotidien."],
      ["Pour une reprise", "Préparez l’année, la motorisation, le kilométrage et les factures d’entretien disponibles. Signalez les défauts de carrosserie et les réparations récentes."],
    ],
    questions: [
      ["Puis-je venir voir un véhicule ?", "Appelez l’atelier avant de vous déplacer pour confirmer sa disponibilité et convenir d’un rendez-vous."],
      ["La garantie est-elle la même pour tous les véhicules ?", "Demandez à l’équipe le détail de la couverture, des exclusions et de la durée pour le véhicule qui vous intéresse."],
    ],
    related: ["contact","realisations","carrosserie"],
  },
  realisations: {
    title: "Avant et après réparation à Saint-Genis-Laval",
    headline: ["Nos", "réalisations."], photo: "polish",
    intro: "Découvrez comment examiner une réparation de carrosserie à Saint-Genis-Laval, de l’alignement des panneaux aux reflets du vernis.",
    focus: "Où poser le regard ?",
    notes: [
      ["Le long d’une arête", "Suivez la ligne du panneau d’une extrémité à l’autre. Une vue de trois quarts aide à apprécier le galbe d’une aile et sa jonction avec la portière."],
      ["Dans les reflets", "Comparez la teinte de la zone réparée à celle du panneau voisin. Une seconde vue sous un autre angle aide à distinguer les reflets de la couleur du vernis."],
    ],
    questions: [
      ["La transformation en ouverture du site est-elle un chantier réel ?", "Non. L’animation de l’accueil est une simulation. Les dossiers de cette rubrique sont alimentés par les photos avant et après que publie l’atelier."],
    ],
    related: ["carrosserie","peinture-automobile","devis-carrosserie"],
  },
  "devis-carrosserie": {
    title: "Devis carrosserie gratuit à Saint-Genis-Laval",
    headline: ["Un devis", "carrosserie."], photo: "red",
    intro: "Demandez un devis gratuit à Veny Cars. Décrivez le véhicule et les dégâts, puis envoyez vos photos par WhatsApp ou passez à l’atelier de Saint-Genis-Laval.",
    focus: "Trois photos utiles.",
    notes: [
      ["De loin", "Cadrez la voiture entière du côté touché pour situer l’impact. Évitez les plaques et les visages dans le cadre."],
      ["De biais", "Placez-vous de trois quarts pour révéler les déformations dans les reflets et l’écart entre les panneaux."],
      ["De près", "Une dernière photo, nette et sans flash, permet de voir la profondeur apparente d’une rayure et l’état de la peinture."],
    ],
    questions: [
      ["Puis-je joindre les photos au formulaire ?", "Le formulaire sert à décrire la demande. Pour les photos, utilisez le lien WhatsApp et indiquez le même nom pour que l’équipe puisse faire le rapprochement."],
      ["Dois-je passer à l’atelier ?", "Une visite peut être nécessaire pour vérifier les éléments cachés et confirmer le chiffrage. Précisez vos disponibilités dans le message."],
    ],
    related: ["contact","sinistre-assurance","carrosserie"],
  },
  contact: {
    title: "Contact et horaires du carrossier à Saint-Genis-Laval",
    headline: ["Venir à", "l’atelier."], photo: "night",
    intro: `Retrouvez Veny Cars au ${workshop.street} à Saint-Genis-Laval (69230). ${hours}. Fermé le samedi.`,
    focus: "Préparer votre visite.",
    notes: [
      ["Un premier passage", "Appelez avant votre venue pour que l’équipe puisse prévoir le temps d’examiner le véhicule. Précisez s’il s’agit d’un choc, d’une retouche de peinture ou d’un vitrage."],
      ["Un dépôt de véhicule", "Confirmez votre heure d’arrivée avec l’atelier. Pour une réparation après sinistre, gardez la référence du dossier et les informations sur l’expertise à portée de main."],
    ],
    questions: [
      ["Comment trouver l’atelier depuis Lyon Sud ?", "Utilisez le lien d’itinéraire vers Veny Cars. Il ouvre la destination dans Google Maps depuis votre position, que vous veniez d’Oullins-Pierre-Bénite, de Brignais ou d’Irigny."],
      ["Peut-on écrire en dehors des horaires ?", "Oui, laissez votre demande et votre numéro de téléphone dans le formulaire. L’équipe en prendra connaissance à la réouverture."],
    ],
    related: ["devis-carrosserie","carrosserie","vehicules-occasion"],
  },
}
