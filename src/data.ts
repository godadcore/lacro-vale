export type NavPage = "studio" | "portfolio" | "services" | "journal" | "contact"

export type Route =
  | { name: "home" }
  | { name: "studio"; section?: "methodology" | "team" }
  | { name: "portfolio" }
  | { name: "project"; id: string }
  | { name: "services"; service?: string }
  | { name: "start" }
  | { name: "submitted" }
  | { name: "journal" }
  | { name: "article"; id: string }
  | { name: "contact"; tab?: "process" | "inquiry" }

export const nav: { label: string; page: NavPage }[] = [
  { label: "Studio", page: "studio" },
  { label: "Portfolio", page: "portfolio" },
  { label: "Services", page: "services" },
  { label: "Journal", page: "journal" },
  { label: "Contact", page: "contact" },
]

export const imgs = {
  hero: "/images/hero.jpg",
  residenceHero: "/images/residence-hero.jpg",
  residence2: "/images/residence-2.jpg",
  residence3: "/images/residence-3.jpg",
  services: "/images/services.jpg",
  cta: "/images/cta-forest.jpg",
  homeA: "/images/home-a.jpg",
  homeB: "/images/home-b.jpg",
  thumb1: "/images/thumb-1.jpg",
  thumb2: "/images/thumb-2.jpg",
  thumb3: "/images/thumb-3.jpg",
  journal1: "/images/journal-1.jpg",
  journal2: "/images/journal-2.jpg",
  journal3: "/images/journal-3.jpg",
  journal4: "/images/journal-4.jpg",
  journal5: "/images/journal-5.jpg",
  articlesHero: "/images/articles-hero.jpg",
  studioHero: "/images/studio-hero.jpg",
  team1: "/images/team-1.jpg",
  team2: "/images/team-2.jpg",
  team3: "/images/team-3.jpg",
}

export const stats = [
  { value: "10+", title: "A measured practice.", body: "Years shaping quiet, intentional interiors across Lagos and beyond." },
  { value: "35+", title: "Hands we trust.", body: "Nigerian artisans, makers, and specialists who finish every detail." },
  { value: "80+", title: "Rooms in use.", body: "Completed spaces lived in daily from Island to the mainland." },
  { value: "3/4", title: "Quietly recommended.", body: "Most new commissions arrive through client referrals." },
]

export const services = [
  {
    id: "interior-direction",
    title: "Interior Direction",
    body: "Concepts, palettes, and room stories shaped around Nigerian living.",
    detail: "We begin with how the household moves through the day, then set a clear visual direction: mood, palette, proportion, and the story each room should hold.",
  },
  {
    id: "material-curation",
    title: "Material Curation",
    body: "Surfaces, textiles, and finishes chosen for climate, touch, and longevity.",
    detail: "Every finish is selected for Lagos light, humidity, and wear. Stone, timber, linen, metal, and clay are balanced for tactility and lasting performance.",
  },
  {
    id: "spatial-planning",
    title: "Spatial Planning",
    body: "Layouts shaped around flow, proportion, light, and daily utility.",
    detail: "Plans are tuned for circulation, privacy, and natural light so rooms feel calm in use, not only in photographs.",
  },
  {
    id: "final-styling",
    title: "Final Styling",
    body: "Furniture, art, objects, and layered details that settle a home.",
    detail: "The last layer: furniture, art, lighting, and objects that make the architecture feel lived in. From here, clients move into Start a Project.",
  },
]

export const journal = [
  {
    id: "open-plans-island",
    tag: "ARCHITECTURE",
    date: "Nov 14",
    title: "Open Plans for Island Living: Boundaries Without Walls",
    image: imgs.journal1,
    body: "On Lagos Island, open plans only work when light, privacy, and airflow are designed together. We look at how rooms can feel continuous without losing quiet corners for rest and work.",
  },
  {
    id: "tactile-home",
    tag: "MATERIALS",
    date: "Oct 02",
    title: "The Tactile Home: Layering Wood, Linen, and Clay",
    image: imgs.journal2,
    body: "Material calm is not minimal emptiness. It is the right density of texture: timber that warms the hand, linen that softens light, clay that keeps rooms grounded.",
  },
  {
    id: "lagos-light",
    tag: "LIGHTING",
    date: "Sep 28",
    title: "Lagos Light: Sculpting Rooms with Shadow",
    image: imgs.journal3,
    body: "Harsh midday sun and soft evening glow ask for different strategies. We sculpt openings, sheers, and fixtures so rooms stay usable and atmospheric through the day.",
  },
  {
    id: "brief-to-build",
    tag: "PROCESS",
    date: "Aug 19",
    title: "From Brief to Build: How a Lekki Home Finds Its Calm",
    image: imgs.journal4,
    body: "A Lekki duplex taught us again that clear diagnostics beat decorative guesswork. Site, family rhythm, and climate came before a single furniture sketch.",
  },
  {
    id: "ceilings-quiet",
    tag: "DETAIL",
    date: "Jul 08",
    title: "Ceilings That Hold Quiet: Geometry and Glow",
    image: imgs.journal5,
    body: "Ceilings can carry quiet. Soft geometry and concealed glow keep the room settled while still giving architecture a clear upper plane.",
  },
]

export const faqs = [
  {
    q: "What defines Lacro Vale's design philosophy?",
    a: "We compose Nigerian homes with clarity, restraint, and lasting intention. Every room balances proportion, materiality, light, and the quiet rituals of daily living.",
  },
  {
    q: "How is the timeline structured from first conversation to handover?",
    a: "Most residences move through discovery, concept, refinement, and curation. Timelines depend on scope, but every phase stays transparent and paced.",
  },
  {
    q: "Do you collaborate with architects and builders in Nigeria?",
    a: "Yes. We work beside architects, contractors, and specialist makers so the design intent survives construction and finishes on site.",
  },
  {
    q: "What types of residences do you typically take on?",
    a: "Private Island homes, Lekki and Ikoyi residences, and layered urban apartments where craft and calm matter more than spectacle.",
  },
  {
    q: "How do consultations and project inquiries begin?",
    a: "Use Start a Project or the Contact inquiry form. Share place, timeline, and how you want the home to feel. We reply with next steps.",
  },
]

export const processSteps = [
  {
    n: "01",
    title: "Vision & Diagnostics",
    body: "Reading site, climate, and family rhythms to set an uncompromised aesthetic framework.",
  },
  {
    n: "02",
    title: "Refinement & Modeling",
    body: "Tuning spatial geometries, textures, and bespoke joinery for a balanced environment.",
  },
  {
    n: "03",
    title: "Curation & Handover",
    body: "Managing integration and build supervision through a flawlessly completed home.",
  },
]

export const projects = [
  {
    id: "casa-tide",
    name: "Casa Tide",
    place: "Lagos Island, Nigeria",
    type: "Coastal Residence",
    year: "2025",
    beds: "05",
    baths: "04",
    area: "480 m²",
    image: imgs.residenceHero,
    gallery: [imgs.residenceHero, imgs.thumb1, imgs.thumb2, imgs.thumb3],
    summary: "A coastal Island residence composed for light, cross-breeze, and quiet evening rooms overlooking water and green.",
  },
  {
    id: "lekki-courtyard",
    name: "Lekki Courtyard",
    place: "Lekki Phase 1, Lagos",
    type: "Family Duplex",
    year: "2024",
    beds: "06",
    baths: "05",
    area: "620 m²",
    image: imgs.residence2,
    gallery: [imgs.residence2, imgs.homeA, imgs.services, imgs.thumb2],
    summary: "A family duplex organized around a calm courtyard, with layered timber, stone, and shaded outdoor living.",
  },
  {
    id: "ikoyi-pavilion",
    name: "Ikoyi Pavilion",
    place: "Ikoyi, Lagos",
    type: "Penthouse",
    year: "2024",
    beds: "04",
    baths: "04",
    area: "310 m²",
    image: imgs.residence3,
    gallery: [imgs.residence3, imgs.homeB, imgs.cta, imgs.thumb3],
    summary: "An Ikoyi penthouse pavilion tuned for skyline views, soft dusk light, and precise material restraint.",
  },
]

export const team = [
  { name: "Adaeze Okonkwo", role: "Founder & Creative Director", image: imgs.team2 },
  { name: "Tunde Adebayo", role: "Spatial Design Lead", image: imgs.team1 },
  { name: "Chinedu Eze", role: "Materials & Build", image: imgs.team3 },
]

export function navActive(route: Route, page: NavPage) {
  if (page === "studio") return route.name === "studio"
  if (page === "portfolio") return route.name === "portfolio" || route.name === "project"
  if (page === "services") return route.name === "services" || route.name === "start" || route.name === "submitted"
  if (page === "journal") return route.name === "journal" || route.name === "article"
  if (page === "contact") return route.name === "contact"
  return false
}

/** White/transparent header only over dark hero imagery. Light pages keep the solid dark bar. */
export function lightHeaderFor(route: Route) {
  return route.name === "home" || route.name === "studio" || route.name === "project" || route.name === "journal"
}
