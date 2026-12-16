export type Page = "home" | "studio" | "residences" | "process" | "journal" | "start"

export const nav: { label: string; page: Page }[] = [
  { label: "Studio", page: "studio" },
  { label: "Residences", page: "residences" },
  { label: "Process", page: "process" },
  { label: "Journal", page: "journal" },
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
  { title: "Interior Direction", body: "Concepts, palettes, and room stories shaped around Nigerian living." },
  { title: "Material Curation", body: "Surfaces, textiles, and finishes chosen for climate, touch, and longevity." },
  { title: "Spatial Planning", body: "Layouts shaped around flow, proportion, light, and daily utility." },
  { title: "Final Styling", body: "Furniture, art, objects, and layered details that settle a home." },
]

export const journal = [
  {
    tag: "ARCHITECTURE",
    date: "Nov 14",
    title: "Open Plans for Island Living: Boundaries Without Walls",
    image: imgs.journal1,
  },
  {
    tag: "MATERIALS",
    date: "Oct 02",
    title: "The Tactile Home: Layering Wood, Linen, and Clay",
    image: imgs.journal2,
  },
  {
    tag: "LIGHTING",
    date: "Sep 28",
    title: "Lagos Light: Sculpting Rooms with Shadow",
    image: imgs.journal3,
  },
  {
    tag: "PROCESS",
    date: "Aug 19",
    title: "From Brief to Build: How a Lekki Home Finds Its Calm",
    image: imgs.journal4,
  },
  {
    tag: "DETAIL",
    date: "Jul 08",
    title: "Ceilings That Hold Quiet: Geometry and Glow",
    image: imgs.journal5,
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
    a: "Start with a short conversation about place, timeline, and how you want the home to feel. From there we shape a considered proposal.",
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

export const residences = [
  {
    name: "Casa Tide",
    place: "Lagos Island, Nigeria",
    type: "Coastal Residence",
    year: "2025",
    beds: "05",
    baths: "04",
    area: "480 m²",
    image: imgs.residenceHero,
  },
  {
    name: "Lekki Courtyard",
    place: "Lekki Phase 1, Lagos",
    type: "Family Duplex",
    year: "2024",
    beds: "06",
    baths: "05",
    area: "620 m²",
    image: imgs.residence2,
  },
  {
    name: "Ikoyi Pavilion",
    place: "Ikoyi, Lagos",
    type: "Penthouse",
    year: "2024",
    beds: "04",
    baths: "04",
    area: "310 m²",
    image: imgs.residence3,
  },
]

export const team = [
  { name: "Adaeze Okonkwo", role: "Founder & Creative Director", image: imgs.team2 },
  { name: "Tunde Adebayo", role: "Spatial Design Lead", image: imgs.team1 },
  { name: "Chinedu Eze", role: "Materials & Build", image: imgs.team3 },
]
