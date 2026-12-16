import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import {
  faqs,
  imgs,
  journal,
  lightHeaderFor,
  nav,
  navActive,
  processSteps,
  projects,
  services,
  stats,
  team,
  type Route,
} from "./data"

function useReveal(dep: unknown) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const nodes = root.querySelectorAll<HTMLElement>(".reveal")
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("is-in")
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    )
    nodes.forEach((node) => io.observe(node))
    return () => io.disconnect()
  }, [dep])
  return ref
}

function Logo({ light = false, onNavigate }: { light?: boolean; onNavigate?: () => void }) {
  return (
    <button type="button" onClick={onNavigate} className={`logo-lockup text-left ${light ? "text-white" : "text-ink"}`} aria-label="Lacro Vale home">
      <img src={light ? "/brand/mark-light.svg?v=7" : "/brand/mark.svg?v=7"} alt="" className="logo-lockup__mark" />
      <span className="logo-lockup__text">
        <span className="logo-lockup__name">Lacro Vale</span>
        <span className={`logo-lockup__meta ${light ? "text-white" : "text-mute"}`}>Interior Architecture</span>
      </span>
    </button>
  )
}

function Pill({
  children,
  className = "",
  onClick,
  type = "button",
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
  type?: "button" | "submit" | "reset"
}) {
  return (
    <button type={type} onClick={onClick} className={`inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-medium transition duration-300 ${className}`}>
      {children}
    </button>
  )
}

function Arrow({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${dark ? "bg-ink text-white" : "bg-white text-ink"}`} aria-hidden="true">
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

/** Two-line mark: longer top bar, shorter bottom bar. Opens into an X. */
function MenuIcon({ open, ink = false }: { open: boolean; ink?: boolean }) {
  const bar = ink ? "bg-ink" : "bg-white"
  return (
    <span className="burger" aria-hidden="true">
      <span className={`burger__bar burger__bar--long ${bar} ${open ? "burger__bar--open-long" : ""}`} />
      <span className={`burger__bar burger__bar--short ${bar} ${open ? "burger__bar--open-short" : ""}`} />
    </span>
  )
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] text-ink uppercase">
      <span aria-hidden="true">+</span>
      {children}
    </span>
  )
}

function Shell({
  route,
  go,
  children,
}: {
  route: Route
  go: (route: Route) => void
  children: ReactNode
}) {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const revealRef = useReveal(route)
  const lightHeader = lightHeaderFor(route)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [route])

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menu])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [route])

  const navigate = (next: Route) => {
    setMenu(false)
    go(next)
  }

  return (
    <div className="bg-paper text-ink">
      <header className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${scrolled || !lightHeader ? "bg-ink/90 backdrop-blur-md" : "bg-transparent"}`}>
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-[5vw] py-3.5 sm:gap-4 sm:py-4">
          <Logo light onNavigate={() => navigate({ name: "home" })} />
          <nav aria-label="Primary" className="hidden items-center gap-8 text-[13px] font-medium text-white/90 lg:flex">
            {nav.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => navigate({ name: item.page })}
                className={`transition hover:text-white ${navActive(route, item.page) ? "text-white" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden lg:block">
              <Pill onClick={() => navigate({ name: "start" })} className="border border-white/70 bg-transparent text-white hover:bg-white hover:text-ink">
                Start A Project
              </Pill>
            </div>
            <button
              type="button"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              aria-controls="mobile-nav"
              onClick={() => setMenu((open) => !open)}
              className="grid h-11 w-11 place-items-center rounded-full lg:hidden"
            >
              <MenuIcon open={menu} />
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-40 bg-ink/45 transition lg:hidden ${menu ? "opacity-100" : "pointer-events-none opacity-0"}`} onClick={() => setMenu(false)} aria-hidden={!menu} />
      <aside id="mobile-nav" className={`fixed inset-y-0 right-0 z-50 flex w-[min(20rem,88vw)] flex-col bg-paper px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-[-16px_0_40px_rgba(0,0,0,.12)] transition-transform duration-300 ease-out lg:hidden ${menu ? "translate-x-0" : "translate-x-full"}`}>
        <div className="mb-8 flex items-center justify-between gap-3">
          <Logo onNavigate={() => navigate({ name: "home" })} />
          <button type="button" aria-label="Close menu" onClick={() => setMenu(false)} className="grid h-11 w-11 place-items-center rounded-full">
            <MenuIcon open ink />
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 text-base font-medium">
          <button type="button" onClick={() => navigate({ name: "home" })} className="border-b border-line py-3.5 text-left">Homepage</button>
          {nav.map((item) => (
            <button key={item.page} type="button" onClick={() => navigate({ name: item.page })} className="border-b border-line py-3.5 text-left">{item.label}</button>
          ))}
        </nav>
        <Pill onClick={() => navigate({ name: "start" })} className="mt-auto justify-center bg-ink text-white">
          Start A Project <Arrow />
        </Pill>
      </aside>

      <div key={`${route.name}-${"id" in route ? route.id : ""}-${"tab" in route ? route.tab : ""}-${"service" in route ? route.service : ""}`} ref={revealRef}>
        {children}
      </div>

      <footer className="bg-ink text-white">
        <div className="mx-auto max-w-[1440px] px-[5vw] pt-14 pb-10 md:pt-16">
          <h2 className="max-w-2xl font-serif text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.12]">
            Ready to begin a new <span className="italic">room story</span> in Nigeria?
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/65">
            Services lead into Start a Project. Contact holds Process & FAQ and the Inquiry Form.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Pill onClick={() => navigate({ name: "start" })} className="bg-white text-ink hover:bg-mist">
              Start A Project <Arrow dark />
            </Pill>
            <Pill onClick={() => navigate({ name: "contact", tab: "inquiry" })} className="border border-white/40 text-white hover:bg-white hover:text-ink">
              Contact Inquiry Form
            </Pill>
          </div>

          <div className="mt-12 grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <p className="text-xs tracking-[0.14em] text-white/45 uppercase">Studio</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li><button type="button" onClick={() => navigate({ name: "studio", section: "methodology" })} className="hover:text-white">Methodology</button></li>
                <li><button type="button" onClick={() => navigate({ name: "studio", section: "team" })} className="hover:text-white">The Team</button></li>
              </ul>
            </div>
            <div>
              <p className="text-xs tracking-[0.14em] text-white/45 uppercase">Portfolio</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li><button type="button" onClick={() => navigate({ name: "portfolio" })} className="hover:text-white">Project Listing</button></li>
                <li><button type="button" onClick={() => navigate({ name: "project", id: projects[0].id })} className="hover:text-white">Project Details</button></li>
              </ul>
            </div>
            <div>
              <p className="text-xs tracking-[0.14em] text-white/45 uppercase">Services</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                {services.map((item) => (
                  <li key={item.id}><button type="button" onClick={() => navigate({ name: "services", service: item.id })} className="hover:text-white">{item.title}</button></li>
                ))}
                <li><button type="button" onClick={() => navigate({ name: "start" })} className="hover:text-white">Start a project</button></li>
              </ul>
            </div>
            <div>
              <p className="text-xs tracking-[0.14em] text-white/45 uppercase">Journal</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li><button type="button" onClick={() => navigate({ name: "journal" })} className="hover:text-white">All Articles</button></li>
                <li><button type="button" onClick={() => navigate({ name: "article", id: journal[0].id })} className="hover:text-white">Article Details</button></li>
              </ul>
            </div>
            <div>
              <p className="text-xs tracking-[0.14em] text-white/45 uppercase">Contact</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li><button type="button" onClick={() => navigate({ name: "contact", tab: "process" })} className="hover:text-white">Process & FAQ</button></li>
                <li><button type="button" onClick={() => navigate({ name: "contact", tab: "inquiry" })} className="hover:text-white">Inquiry Form</button></li>
                <li>Lagos Island, Nigeria</li>
              </ul>
            </div>
          </div>

          <p className="mt-16 overflow-hidden font-serif text-[clamp(3rem,14vw,9rem)] leading-none tracking-[-0.03em] text-white/10 select-none">
            Lacro <span className="italic">Vale</span>
          </p>
          <p className="mt-4 text-xs text-white/40">© Lacro Vale Interior Architecture · Nigeria</p>
        </div>
      </footer>
    </div>
  )
}

function Home({ go }: { go: (route: Route) => void }) {
  const featured = projects[0]
  return (
    <main>
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <img src={imgs.hero} alt="" className="absolute inset-0 h-full w-full object-cover anim-fade-in" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,20,20,.5)_0%,rgba(20,20,20,.28)_42%,rgba(20,20,20,.6)_100%)]" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-[5vw] pb-16 pt-28 text-white md:pb-20">
          <p className="max-w-md text-sm leading-relaxed text-white/90 anim-fade-up delay-1 md:text-[15px]">
            We design layered, quietly luxurious interiors for Nigerian homes, with a measured balance of proportion, materiality, light, and daily comfort.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 anim-fade-up delay-2">
            <Pill onClick={() => go({ name: "portfolio" })} className="bg-white text-ink hover:bg-mist">
              View Portfolio <Arrow dark />
            </Pill>
            <Pill onClick={() => go({ name: "services" })} className="border border-white/70 text-white hover:bg-white hover:text-ink">
              Explore Services
            </Pill>
          </div>
          <h1 className="mt-10 font-serif text-[clamp(3.4rem,11vw,8.4rem)] leading-[0.9] font-medium tracking-[-0.03em] anim-fade-up delay-3">
            Lacro <span className="italic">Vale</span>
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-[5vw] py-20 md:py-28">
        <div className="reveal"><Tag>Studio</Tag></div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <h2 className="reveal reveal-delay-1 max-w-xl font-serif text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.12]">
            Homes composed with clarity, restraint, and lasting intention.
          </h2>
          <div className="reveal reveal-delay-2">
            <p className="max-w-md font-serif text-[1.05rem] leading-relaxed text-mute italic md:text-lg">
              From Island apartments to Lekki family homes, we study how a household moves before we shape a single surface.
            </p>
            <Pill onClick={() => go({ name: "studio" })} className="mt-8 bg-ink text-white hover:bg-black">
              Enter Studio <Arrow />
            </Pill>
          </div>
        </div>
        <div className="mt-16 grid gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
          {stats.map((item) => (
            <div key={item.value} className="reveal lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <p className="font-serif text-[clamp(2.4rem,4vw,3.4rem)] leading-none tracking-[-0.03em]">{item.value}</p>
              <p className="mt-4 text-sm font-semibold">{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-mute">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden">
        <img src={featured.image} alt={featured.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="relative mx-auto grid min-h-[70vh] max-w-[1440px] content-end px-[5vw] py-16 text-white">
          <div className="reveal">
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-white/75">Portfolio · Project Listing</p>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,6vw,5rem)] leading-none">{featured.name}</h2>
            <p className="mt-4 max-w-lg text-sm text-white/80">{featured.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Pill onClick={() => go({ name: "project", id: featured.id })} className="bg-white text-ink hover:bg-mist">
                Project Details <Arrow dark />
              </Pill>
              <Pill onClick={() => go({ name: "portfolio" })} className="border border-white/70 text-white hover:bg-white hover:text-ink">
                All Projects
              </Pill>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-[5vw] py-20 md:py-28">
        <div className="reveal"><Tag>Services</Tag></div>
        <h2 className="reveal reveal-delay-1 mt-6 max-w-lg font-serif text-[clamp(2rem,4vw,3.2rem)]">Four services, then Start a project</h2>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {services.map((item) => (
            <button key={item.id} type="button" onClick={() => go({ name: "services", service: item.id })} className="reveal rounded-2xl bg-mist p-5 text-left transition hover:-translate-y-0.5 hover:shadow-sm">
              <h3 className="text-sm font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{item.body}</p>
            </button>
          ))}
        </div>
        <Pill onClick={() => go({ name: "start" })} className="mt-8 bg-ink text-white hover:bg-black">
          Start a project <Arrow />
        </Pill>
      </section>
    </main>
  )
}

function StudioPage({ route }: { route: Extract<Route, { name: "studio" }> }) {
  useEffect(() => {
    if (!route.section) return
    const id = route.section === "methodology" ? "methodology" : "team"
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [route.section])

  return (
    <main>
      <section className="relative isolate min-h-[70svh] overflow-hidden">
        <img src={imgs.studioHero} alt="" className="absolute inset-0 h-full w-full object-cover anim-fade-in" />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="relative mx-auto flex min-h-[70svh] max-w-[1440px] flex-col justify-end px-[5vw] pb-16 pt-28 text-white">
          <p className="text-[11px] tracking-[0.16em] uppercase text-white/70 anim-fade-up">Studio</p>
          <h1 className="mt-3 font-serif text-[clamp(2.8rem,8vw,5.5rem)] font-medium tracking-[-0.03em] anim-fade-up delay-1">
            Artful Concepts, <span className="italic">Enduring Luxury</span>
          </h1>
        </div>
      </section>

      <section id="methodology" className="mx-auto max-w-[1440px] scroll-mt-28 px-[5vw] py-20 md:py-28">
        <div className="reveal"><Tag>Methodology</Tag></div>
        <h2 className="reveal reveal-delay-1 mt-6 max-w-3xl font-serif text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.2]">
          We transform blank structures into deeply intentional environments shaped by Nigerian climate, context, and the way families actually live.
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {processSteps.map((step) => (
            <article key={step.n} className="reveal rounded-2xl bg-mist p-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-xs font-semibold text-mute">{step.n}</span>
              <h3 className="mt-4 text-sm font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="team" className="scroll-mt-28 border-t border-line px-[5vw] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="reveal"><Tag>The Team</Tag></div>
          <h2 className="reveal reveal-delay-1 mt-6 font-serif text-[clamp(2rem,4vw,3rem)]">People behind the quiet rooms</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((person) => (
              <article key={person.name} className="reveal">
                <img src={person.image} alt={person.name} className="aspect-[3/4] w-full rounded-2xl object-cover" />
                <h3 className="mt-4 text-base font-semibold">{person.name}</h3>
                <p className="mt-1 text-sm text-mute">{person.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

function PortfolioPage({ go }: { go: (route: Route) => void }) {
  return (
    <main>
      <section className="mx-auto max-w-[1440px] px-[5vw] pt-28 pb-10 md:pt-32">
        <div className="anim-fade-up"><Tag>Portfolio</Tag></div>
        <h1 className="anim-fade-up delay-1 mt-6 font-serif text-[clamp(2.4rem,5vw,4rem)]">Project Listing</h1>
        <p className="anim-fade-up delay-2 mt-4 max-w-xl text-sm text-mute">Selected residences across Lagos Island, Lekki, and Ikoyi. Open any project for details.</p>
      </section>
      <section className="mx-auto max-w-[1440px] px-[5vw] pb-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((item) => (
            <button key={item.id} type="button" onClick={() => go({ name: "project", id: item.id })} className="reveal group text-left">
              <div className="overflow-hidden rounded-2xl">
                <img src={item.image} alt={item.name} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
              </div>
              <p className="mt-4 text-[11px] tracking-[0.12em] text-mute uppercase">{item.place}</p>
              <h2 className="mt-1 font-serif text-2xl">{item.name}</h2>
              <p className="mt-1 text-sm text-mute">{item.type} · {item.year}</p>
            </button>
          ))}
        </div>
      </section>
    </main>
  )
}

function ProjectDetailsPage({ id, go }: { id: string; go: (route: Route) => void }) {
  const project = projects.find((item) => item.id === id) ?? projects[0]
  return (
    <main>
      <section className="relative isolate overflow-hidden">
        <img src={project.image} alt={project.name} className="absolute inset-0 h-full w-full object-cover anim-fade-in" />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="relative mx-auto grid min-h-[85svh] max-w-[1440px] content-end px-[5vw] py-16 pt-28 text-white">
          <p className="text-[11px] tracking-[0.16em] uppercase text-white/75 anim-fade-up">Project Details · {project.place}</p>
          <h1 className="mt-4 font-serif text-[clamp(2.6rem,6vw,5rem)] leading-none anim-fade-up delay-1">{project.name}</h1>
          <div className="mt-8 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4 anim-fade-up delay-2">
            {[
              ["Bedrooms", project.beds],
              ["Bathrooms", project.baths],
              ["Interior", project.area],
              ["Delivery", project.year],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[10px] tracking-[0.14em] text-white/65 uppercase">{label}</p>
                <p className="mt-1 font-serif text-2xl">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-[5vw] py-16 md:py-24">
        <p className="reveal max-w-2xl text-base leading-relaxed text-mute md:text-lg">{project.summary}</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {project.gallery.map((src) => (
            <img key={src} src={src} alt="" className="reveal aspect-[4/3] w-full rounded-2xl object-cover" />
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Pill onClick={() => go({ name: "portfolio" })} className="border border-line bg-mist text-ink">
            Back to Project Listing
          </Pill>
          <Pill onClick={() => go({ name: "start" })} className="bg-ink text-white hover:bg-black">
            Start a project <Arrow />
          </Pill>
        </div>
      </section>
    </main>
  )
}

function ServicesPage({ route, go }: { route: Extract<Route, { name: "services" }>; go: (route: Route) => void }) {
  useEffect(() => {
    if (!route.service) return
    document.getElementById(route.service)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [route.service])

  return (
    <main>
      <section className="mx-auto max-w-[1440px] px-[5vw] pt-28 pb-10 md:pt-32">
        <div className="anim-fade-up"><Tag>Services</Tag></div>
        <h1 className="anim-fade-up delay-1 mt-6 max-w-2xl font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.1]">
          Interior Direction to Final Styling
        </h1>
        <p className="anim-fade-up delay-2 mt-4 max-w-xl text-sm text-mute">
          Interior Direction, Material Curation, Spatial Planning, then Final Styling. From there, Start a project.
        </p>
      </section>

      <section className="mx-auto max-w-[1440px] space-y-6 px-[5vw] pb-10">
        {services.map((item, index) => (
          <article key={item.id} id={item.id} className="reveal scroll-mt-28 rounded-[1.4rem] border border-line p-6 md:p-8">
            <p className="text-xs tracking-[0.14em] text-mute uppercase">0{index + 1}</p>
            <h2 className="mt-3 font-serif text-[clamp(1.8rem,3vw,2.6rem)]">{item.title}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute md:text-[15px]">{item.detail}</p>
            {item.id === "final-styling" && (
              <Pill onClick={() => go({ name: "start" })} className="mt-8 bg-ink text-white hover:bg-black">
                Start a project <Arrow />
              </Pill>
            )}
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-[1440px] px-[5vw] pb-24">
        <div className="reveal grid gap-6 rounded-[1.5rem] bg-mist p-6 md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <h2 className="font-serif text-[clamp(1.8rem,3vw,2.4rem)]">Next in the flow</h2>
            <p className="mt-2 max-w-lg text-sm text-mute">After Final Styling, Start a project opens the inquiry. Submit to reach Project Inquiry Submitted.</p>
          </div>
          <Pill onClick={() => go({ name: "start" })} className="justify-center bg-ink text-white hover:bg-black">
            Start a project <Arrow />
          </Pill>
        </div>
      </section>
    </main>
  )
}

const projectTypes = [
  "Full home interiors",
  "Apartment / penthouse",
  "Single room suite",
  "Renovation / restyle",
  "Consultation only",
] as const

function CustomSelect({
  name,
  label,
  options,
  placeholder = "Select one",
  required = false,
}: {
  name: string
  label: string
  options: readonly string[]
  placeholder?: string
  required?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState("")
  const [active, setActive] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = `${name}-listbox`

  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const selectOption = (option: string) => {
    setValue(option)
    setOpen(false)
  }

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      setOpen(true)
      setActive(Math.max(0, options.indexOf(value as (typeof options)[number])))
    }
  }

  const onListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActive((index) => (index + 1) % options.length)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActive((index) => (index - 1 + options.length) % options.length)
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      selectOption(options[active])
    } else if (event.key === "Escape") {
      event.preventDefault()
      setOpen(false)
    } else if (event.key === "Home") {
      event.preventDefault()
      setActive(0)
    } else if (event.key === "End") {
      event.preventDefault()
      setActive(options.length - 1)
    }
  }

  return (
    <div ref={rootRef} className="relative grid gap-2 text-sm">
      <span className="font-medium" id={`${name}-label`}>{label}</span>
      <input
        name={name}
        value={value}
        required={required}
        tabIndex={-1}
        aria-hidden="true"
        onChange={() => undefined}
        className="pointer-events-none absolute h-px w-px opacity-0"
      />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${name}-label`}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={onTriggerKeyDown}
        className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-full border bg-mist px-4 text-left outline-none transition ${open ? "border-ink" : "border-line hover:border-ink/40"}`}
      >
        <span className={value ? "text-ink" : "text-mute"}>{value || placeholder}</span>
        <svg viewBox="0 0 16 16" className={`h-4 w-4 shrink-0 text-mute transition duration-300 ${open ? "rotate-180" : ""}`} fill="none" aria-hidden="true">
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={`${name}-label`}
          onKeyDown={onListKeyDown}
          className="absolute top-[calc(100%-0.15rem)] right-0 left-0 z-30 max-h-64 overflow-auto rounded-3xl border border-line bg-paper p-2 shadow-[0_18px_50px_rgba(20,20,20,0.12)] outline-none"
        >
          {options.map((option, index) => {
            const selected = value === option
            const highlighted = active === index
            return (
              <li key={option} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onClick={() => selectOption(option)}
                  className={`flex w-full items-center justify-between rounded-full px-4 py-3 text-left text-sm transition ${highlighted || selected ? "bg-mist text-ink" : "text-mute hover:bg-mist hover:text-ink"}`}
                >
                  <span>{option}</span>
                  {selected && (
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function InquiryForm({ onSubmitted }: { onSubmitted: () => void }) {
  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmitted()
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm">
          <span className="font-medium">Full name</span>
          <input required name="name" className="min-h-12 rounded-full border border-line bg-mist px-4 outline-none focus:border-ink" placeholder="Adaeze Okonkwo" />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="font-medium">Email</span>
          <input required type="email" name="email" className="min-h-12 rounded-full border border-line bg-mist px-4 outline-none focus:border-ink" placeholder="you@email.com" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm">
          <span className="font-medium">Phone / WhatsApp</span>
          <input name="phone" className="min-h-12 rounded-full border border-line bg-mist px-4 outline-none focus:border-ink" placeholder="+234…" />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="font-medium">Location</span>
          <input required name="location" className="min-h-12 rounded-full border border-line bg-mist px-4 outline-none focus:border-ink" placeholder="Lagos Island, Lekki, Ikoyi…" />
        </label>
      </div>
      <CustomSelect name="type" label="Project type" options={projectTypes} required />
      <label className="grid gap-2 text-sm">
        <span className="font-medium">Tell us about the home</span>
        <textarea required name="brief" rows={5} className="rounded-3xl border border-line bg-mist px-4 py-3 outline-none focus:border-ink" placeholder="Size, rooms, what you want the home to feel like…" />
      </label>
      <Pill type="submit" className="mt-2 justify-center bg-ink text-white hover:bg-black">
        Submit inquiry <Arrow />
      </Pill>
    </form>
  )
}

function StartPage({ go }: { go: (route: Route) => void }) {
  return (
    <main>
      <section className="mx-auto grid max-w-[1440px] gap-12 px-[5vw] pt-28 pb-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:pt-32 lg:pb-28">
        <div>
          <div className="anim-fade-up"><Tag>Start a project</Tag></div>
          <h1 className="anim-fade-up delay-1 mt-6 font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.08]">
            Start a <span className="italic">project</span>
          </h1>
          <p className="anim-fade-up delay-2 mt-5 max-w-md text-sm leading-relaxed text-mute md:text-[15px]">
            Share the home, the rooms that matter, and how you want to live. We reply with consultation next steps.
          </p>
          <img src={imgs.cta} alt="" className="mt-10 hidden aspect-[4/3] w-full rounded-2xl object-cover lg:block" />
        </div>
        <div className="anim-fade-up delay-2 rounded-[1.5rem] border border-line p-6 shadow-[0_20px_60px_rgba(20,20,20,0.06)] md:p-8">
          <InquiryForm onSubmitted={() => go({ name: "submitted" })} />
        </div>
      </section>
    </main>
  )
}

function SubmittedPage({ go }: { go: (route: Route) => void }) {
  return (
    <main>
      <section className="mx-auto flex min-h-[70svh] max-w-[720px] flex-col justify-center px-[5vw] py-28 text-center">
        <div className="anim-fade-up"><Tag>Project Inquiry Submitted</Tag></div>
        <h1 className="anim-fade-up delay-1 mt-6 font-serif text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.1]">
          Your inquiry is with the studio
        </h1>
        <p className="anim-fade-up delay-2 mx-auto mt-5 max-w-md text-sm leading-relaxed text-mute">
          Thank you. A Lacro Vale lead will reply with next steps for consultation.
        </p>
        <div className="anim-fade-up delay-3 mt-8 flex flex-wrap justify-center gap-3">
          <Pill onClick={() => go({ name: "home" })} className="bg-ink text-white hover:bg-black">
            Back to Homepage <Arrow />
          </Pill>
          <Pill onClick={() => go({ name: "portfolio" })} className="border border-line bg-mist text-ink">
            Browse Portfolio
          </Pill>
        </div>
      </section>
    </main>
  )
}

function JournalPage({ go }: { go: (route: Route) => void }) {
  return (
    <main>
      <section className="relative isolate min-h-[70svh] overflow-hidden">
        <img src={imgs.articlesHero} alt="" className="absolute inset-0 h-full w-full object-cover anim-fade-in" />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="relative mx-auto flex min-h-[70svh] max-w-[1440px] flex-col justify-end px-[5vw] pb-16 pt-28 text-white">
          <p className="text-[11px] tracking-[0.16em] uppercase text-white/70 anim-fade-up">Journal</p>
          <h1 className="mt-3 font-serif text-[clamp(2.8rem,8vw,5rem)] font-medium tracking-[-0.03em] anim-fade-up delay-1">All Articles</h1>
          <p className="mt-4 max-w-lg text-sm text-white/85 anim-fade-up delay-2">Ideas and materials that shape how we design Nigerian homes.</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-[5vw] py-16 md:py-24">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {journal.map((item) => (
            <button key={item.id} type="button" onClick={() => go({ name: "article", id: item.id })} className="reveal group text-left">
              <div className="overflow-hidden rounded-2xl">
                <img src={item.image} alt="" className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
              </div>
              <p className="mt-4 text-[11px] tracking-[0.12em] text-mute uppercase">{item.tag} · {item.date}</p>
              <h2 className="mt-2 font-serif text-xl leading-snug md:text-2xl">{item.title}</h2>
            </button>
          ))}
        </div>
      </section>
    </main>
  )
}

function ArticleDetailsPage({ id, go }: { id: string; go: (route: Route) => void }) {
  const article = journal.find((item) => item.id === id) ?? journal[0]
  return (
    <main>
      <section className="mx-auto max-w-[800px] px-[5vw] pt-28 pb-20 md:pt-32">
        <button type="button" onClick={() => go({ name: "journal" })} className="text-sm text-mute hover:text-ink">← All Articles</button>
        <p className="mt-8 text-[11px] tracking-[0.12em] text-mute uppercase">{article.tag} · {article.date}</p>
        <h1 className="mt-4 font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1]">{article.title}</h1>
        <img src={article.image} alt="" className="mt-8 aspect-[16/10] w-full rounded-2xl object-cover" />
        <p className="mt-8 text-base leading-relaxed text-mute md:text-lg">{article.body}</p>
        <Pill onClick={() => go({ name: "start" })} className="mt-10 bg-ink text-white hover:bg-black">
          Start a project <Arrow />
        </Pill>
      </section>
    </main>
  )
}

function ContactPage({ route, go }: { route: Extract<Route, { name: "contact" }>; go: (route: Route) => void }) {
  const tab = route.tab ?? "process"
  const [faqOpen, setFaqOpen] = useState(0)

  return (
    <main>
      <section className="mx-auto max-w-[1440px] px-[5vw] pt-28 pb-8 md:pt-32">
        <div className="anim-fade-up"><Tag>Contact</Tag></div>
        <h1 className="anim-fade-up delay-1 mt-6 font-serif text-[clamp(2.4rem,5vw,4rem)]">Process & FAQ · Inquiry Form</h1>
        <div className="anim-fade-up delay-2 mt-8 flex flex-wrap gap-2">
          <Pill onClick={() => go({ name: "contact", tab: "process" })} className={tab === "process" ? "bg-ink text-white" : "border border-line bg-mist text-ink"}>
            Process & FAQ
          </Pill>
          <Pill onClick={() => go({ name: "contact", tab: "inquiry" })} className={tab === "inquiry" ? "bg-ink text-white" : "border border-line bg-mist text-ink"}>
            Inquiry Form
          </Pill>
        </div>
      </section>

      {tab === "process" ? (
        <section className="mx-auto max-w-[900px] px-[5vw] pb-24">
          <div className="mb-10 grid gap-4 md:grid-cols-3">
            {processSteps.map((step) => (
              <article key={step.n} className="reveal rounded-2xl border border-line p-5">
                <span className="text-xs text-mute">{step.n}</span>
                <h2 className="mt-2 font-serif text-xl">{step.title}</h2>
                <p className="mt-2 text-sm text-mute">{step.body}</p>
              </article>
            ))}
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item, index) => {
              const open = faqOpen === index
              return (
                <div key={item.q} className="reveal py-5">
                  <button type="button" className="flex w-full items-start justify-between gap-4 text-left" aria-expanded={open} onClick={() => setFaqOpen(open ? -1 : index)}>
                    <span className="flex gap-4">
                      <span className="text-sm text-mute">{String(index + 1).padStart(2, "0")}</span>
                      <span className="max-w-xl text-[15px] font-medium">{item.q}</span>
                    </span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line">{open ? "−" : "+"}</span>
                  </button>
                  {open && <p className="mt-4 ml-10 max-w-xl text-sm text-mute">{item.a}</p>}
                </div>
              )
            })}
          </div>
          <Pill onClick={() => go({ name: "contact", tab: "inquiry" })} className="mt-10 bg-ink text-white hover:bg-black">
            Open Inquiry Form <Arrow />
          </Pill>
        </section>
      ) : (
        <section className="mx-auto max-w-[640px] px-[5vw] pb-24">
          <div className="reveal rounded-[1.5rem] border border-line p-6 md:p-8">
            <h2 className="font-serif text-3xl">Inquiry Form</h2>
            <p className="mt-2 text-sm text-mute">Tell us about the home. We reply with consultation next steps.</p>
            <div className="mt-8">
              <InquiryForm onSubmitted={() => go({ name: "submitted" })} />
            </div>
          </div>
        </section>
      )}
    </main>
  )
}

export default function App() {
  const [route, setRoute] = useState<Route>({ name: "home" })

  return (
    <Shell route={route} go={setRoute}>
      {route.name === "home" && <Home go={setRoute} />}
      {route.name === "studio" && <StudioPage route={route} />}
      {route.name === "portfolio" && <PortfolioPage go={setRoute} />}
      {route.name === "project" && <ProjectDetailsPage id={route.id} go={setRoute} />}
      {route.name === "services" && <ServicesPage route={route} go={setRoute} />}
      {route.name === "start" && <StartPage go={setRoute} />}
      {route.name === "submitted" && <SubmittedPage go={setRoute} />}
      {route.name === "journal" && <JournalPage go={setRoute} />}
      {route.name === "article" && <ArticleDetailsPage id={route.id} go={setRoute} />}
      {route.name === "contact" && <ContactPage route={route} go={setRoute} />}
    </Shell>
  )
}
