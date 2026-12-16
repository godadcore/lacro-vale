import { useEffect, useRef, useState, type ReactNode } from "react"
import {
  faqs,
  imgs,
  journal,
  nav,
  processSteps,
  residences,
  services,
  stats,
  team,
  type Page,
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
    <button
      type="button"
      onClick={onNavigate}
      className={`logo-lockup text-left ${light ? "text-white" : "text-ink"}`}
      aria-label="Lacro Vale home"
    >
      <img
        src={light ? "/brand/mark-light.svg?v=4" : "/brand/mark.svg?v=4"}
        alt=""
        className="logo-lockup__mark"
      />
      <span className="logo-lockup__text">
        <span className="logo-lockup__name">Lacro Vale</span>
        <span className={`logo-lockup__meta ${light ? "text-white" : "text-mute"}`}>
          Interior Architecture
        </span>
      </span>
    </button>
  )
}

function Pill({
  children,
  className = "",
  href,
  onClick,
}: {
  children: ReactNode
  className?: string
  href?: string
  onClick?: () => void
}) {
  const base = `inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-medium transition duration-300 ${className}`
  if (href) return <a href={href} onClick={onClick} className={base}>{children}</a>
  return <button type="button" onClick={onClick} className={base}>{children}</button>
}

function Arrow({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition ${dark ? "bg-ink text-white" : "bg-white text-ink"}`} aria-hidden="true">
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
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
  page,
  setPage,
  lightHeader,
  children,
}: {
  page: Page
  setPage: (page: Page) => void
  lightHeader?: boolean
  children: ReactNode
}) {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const revealRef = useReveal(page)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [page])

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menu])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [page])

  const go = (next: Page) => {
    setMenu(false)
    setPage(next)
  }

  return (
    <div className="bg-paper text-ink">
      <header className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${scrolled || !lightHeader ? "bg-ink/90 backdrop-blur-md" : "bg-transparent"}`}>
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-[5vw] py-4">
          <Logo light onNavigate={() => go("home")} />
          <nav aria-label="Primary" className="hidden items-center gap-8 text-[13px] font-medium text-white/90 lg:flex">
            {nav.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => go(item.page)}
                className={`transition hover:text-white ${page === item.page ? "text-white" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Pill onClick={() => go("start")} className="hidden border border-white/70 bg-transparent text-white hover:bg-white hover:text-ink sm:inline-flex">
              Start A Project
            </Pill>
            <button
              type="button"
              aria-expanded={menu}
              aria-controls="mobile-nav"
              onClick={() => setMenu((open) => !open)}
              className="rounded-full border border-white/40 px-4 py-2 text-sm font-medium text-white lg:hidden"
            >
              {menu ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-ink/45 transition lg:hidden ${menu ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setMenu(false)}
        aria-hidden={!menu}
      />
      <aside
        id="mobile-nav"
        className={`fixed inset-y-0 right-0 z-50 flex w-[min(20rem,88vw)] flex-col bg-paper p-6 shadow-[-16px_0_40px_rgba(0,0,0,.12)] transition-transform duration-300 ease-out lg:hidden ${menu ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="mb-8 flex items-center justify-between">
          <Logo onNavigate={() => go("home")} />
          <button type="button" onClick={() => setMenu(false)} className="rounded-full border border-line px-3 py-2 text-sm">Close</button>
        </div>
        <nav className="flex flex-col gap-1 text-base font-medium">
          <button type="button" onClick={() => go("home")} className="border-b border-line py-3 text-left">Home</button>
          {nav.map((item) => (
            <button key={item.page} type="button" onClick={() => go(item.page)} className="border-b border-line py-3 text-left">
              {item.label}
            </button>
          ))}
        </nav>
        <Pill onClick={() => go("start")} className="mt-8 justify-center bg-ink text-white">
          Start A Project <Arrow />
        </Pill>
      </aside>

      <div key={page} ref={revealRef}>{children}</div>

      <footer id="contact" className="bg-ink text-white">
        <div className="mx-auto max-w-[1440px] px-[5vw] pt-20 pb-10">
          <h2 className="reveal max-w-2xl font-serif text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.12]">
            Ready to begin a new <span className="italic">room story</span> in Nigeria?
          </h2>
          <p className="reveal reveal-delay-1 mt-5 max-w-lg text-sm leading-relaxed text-white/65">
            Reach out to discuss your project, timeline, and vision. Every considered interior begins with a simple conversation.
          </p>
          <form
            className="reveal reveal-delay-2 mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="sr-only" htmlFor="inquiry">Email</label>
            <input
              id="inquiry"
              type="email"
              required
              placeholder="inquiry@lacrovale.com"
              className="min-h-12 flex-1 rounded-full border border-white/25 bg-transparent px-5 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/60"
            />
            <Pill className="justify-center bg-white text-ink hover:bg-mist">
              Submit <Arrow dark />
            </Pill>
          </form>

          <div className="mt-16 grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-3">
            <div>
              <p className="text-xs tracking-[0.14em] text-white/45 uppercase">Navigation</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li><button type="button" onClick={() => go("home")} className="hover:text-white">Home</button></li>
                {nav.map((item) => (
                  <li key={item.page}><button type="button" onClick={() => go(item.page)} className="hover:text-white">{item.label}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs tracking-[0.14em] text-white/45 uppercase">Information</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li><button type="button" onClick={() => go("process")} className="hover:text-white">Design Process</button></li>
                <li><button type="button" onClick={() => go("studio")} className="hover:text-white">Services</button></li>
                <li><button type="button" onClick={() => go("start")} className="hover:text-white">Consultation</button></li>
                <li><button type="button" onClick={() => go("start")} className="hover:text-white">Project Inquiry</button></li>
              </ul>
            </div>
            <div>
              <p className="text-xs tracking-[0.14em] text-white/45 uppercase">Studio</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li>Lagos Island, Nigeria</li>
                <li>inquiry@lacrovale.com</li>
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

function Home({ setPage }: { setPage: (page: Page) => void }) {
  const [faqOpen, setFaqOpen] = useState(0)
  const featured = residences[0]

  return (
    <main>
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <img src={imgs.hero} alt="" className="absolute inset-0 h-full w-full object-cover anim-fade-in" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,20,20,.5)_0%,rgba(20,20,20,.28)_42%,rgba(20,20,20,.6)_100%)]" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-[5vw] pb-16 pt-28 text-white md:pb-20">
          <p className="max-w-md text-sm leading-relaxed text-white/90 anim-fade-up delay-1 md:text-[15px]">
            We design layered, quietly luxurious interiors for Nigerian homes, with a measured balance of proportion, materiality, light, and daily comfort.
          </p>
          <div className="mt-6 anim-fade-up delay-2">
            <Pill onClick={() => setPage("start")} className="bg-white text-ink hover:bg-mist">
              Reserve a consultation <Arrow dark />
            </Pill>
          </div>
          <h1 className="mt-10 font-serif text-[clamp(3.4rem,11vw,8.4rem)] leading-[0.9] font-medium tracking-[-0.03em] anim-fade-up delay-3">
            Lacro <span className="italic">Vale</span>
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-[5vw] py-20 md:py-28">
        <div className="reveal"><Tag>Studio Philosophy</Tag></div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <h2 className="reveal reveal-delay-1 max-w-xl font-serif text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.12] font-medium tracking-[-0.02em]">
            Homes composed with clarity, restraint, and lasting intention.
          </h2>
          <div className="reveal reveal-delay-2">
            <p className="max-w-md font-serif text-[1.05rem] leading-relaxed text-mute italic md:text-lg">
              From Island apartments to Lekki family homes, we study how a household moves before we shape a single surface.
            </p>
            <Pill onClick={() => setPage("process")} className="mt-8 bg-ink text-white hover:bg-black">
              Explore Our Process <Arrow />
            </Pill>
          </div>
        </div>
        <div className="mt-16 grid gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
          {stats.map((item, i) => (
            <div key={item.value} className={`reveal reveal-delay-${(i % 3) + 1} lg:px-6 first:lg:pl-0 last:lg:pr-0`}>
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
        <div className="relative mx-auto grid min-h-[78vh] max-w-[1440px] content-end gap-10 px-[5vw] py-16 text-white lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="reveal">
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-white/75">
              Featured Projects · {featured.place} · {featured.type} · {featured.year}
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,6vw,5rem)] leading-none">{featured.name}</h2>
            <div className="mt-8 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                ["Bedrooms", featured.beds],
                ["Bathrooms", featured.baths],
                ["Interior", featured.area],
                ["Delivery", featured.year],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[10px] tracking-[0.14em] text-white/65 uppercase">{label}</p>
                  <p className="mt-1 font-serif text-2xl">{value}</p>
                </div>
              ))}
            </div>
            <Pill onClick={() => setPage("residences")} className="mt-8 bg-white text-ink hover:bg-mist">
              View Residences <Arrow dark />
            </Pill>
          </div>
          <div className="reveal reveal-delay-2 flex flex-col gap-3 sm:items-end">
            <div className="flex gap-2">
              {[imgs.thumb1, imgs.thumb2, imgs.thumb3].map((src) => (
                <img key={src} src={src} alt="" className="h-16 w-20 rounded-xl object-cover ring-1 ring-white/25" />
              ))}
            </div>
            <p className="text-xs tracking-[0.12em] text-white/70 uppercase">01 / 03 — Selected Residences</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-12 px-[5vw] py-20 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:py-28">
        <div>
          <div className="reveal"><Tag>Studio Services</Tag></div>
          <h2 className="reveal reveal-delay-1 mt-6 max-w-lg font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.12]">
            Tailored interiors for Nigerian homes with presence and purpose
          </h2>
          <p className="reveal reveal-delay-2 mt-5 max-w-md text-sm leading-relaxed text-mute md:text-[15px]">
            From first sketches to final styling, every commission is shaped around architectural honesty and the rituals that make a house feel lived in.
          </p>
          <Pill onClick={() => setPage("start")} className="reveal reveal-delay-3 mt-8 bg-ink text-white hover:bg-black">
            Start a Consultation <Arrow />
          </Pill>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {services.map((item, i) => (
              <article key={item.title} className={`reveal reveal-delay-${(i % 3) + 1} rounded-2xl bg-mist p-5 transition hover:-translate-y-0.5 hover:shadow-sm`}>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
        <img src={imgs.services} alt="Lacro Vale interior staircase" className="reveal h-full min-h-[380px] w-full rounded-[1.4rem] object-cover" />
      </section>

      <section className="border-t border-line bg-paper px-[5vw] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="reveal"><Tag>Design Journal</Tag></div>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <h2 className="reveal reveal-delay-1 max-w-md font-serif text-[clamp(2rem,4vw,3.3rem)] leading-[1.12]">Stories from rooms designed</h2>
            <p className="reveal reveal-delay-2 max-w-sm text-sm leading-relaxed text-mute">
              Rituals, materials, light, and quiet details that help a Nigerian house feel deeply personal.
            </p>
          </div>
          <div className="mt-8">
            <Pill onClick={() => setPage("journal")} className="bg-ink text-white hover:bg-black">
              Read All Journal <Arrow />
            </Pill>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <article className="reveal lg:col-span-5">
              <img src={journal[0].image} alt="" className="aspect-[3/4] w-full rounded-2xl object-cover" />
              <p className="mt-4 text-[11px] tracking-[0.12em] text-mute uppercase">{journal[0].tag} · {journal[0].date}</p>
              <h3 className="mt-2 max-w-sm font-serif text-xl leading-snug md:text-2xl">{journal[0].title}</h3>
            </article>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7 lg:content-start">
              {journal.slice(1, 3).map((item, i) => (
                <article key={item.title} className={`reveal reveal-delay-${i + 1}`}>
                  <img src={item.image} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" />
                  <p className="mt-4 text-[11px] tracking-[0.12em] text-mute uppercase">{item.tag} · {item.date}</p>
                  <h3 className="mt-2 font-serif text-lg leading-snug md:text-xl">{item.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-12 px-[5vw] py-20 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
        <div>
          <div className="reveal"><Tag>Client Inquiries</Tag></div>
          <h2 className="reveal reveal-delay-1 mt-6 font-serif text-[clamp(2rem,4vw,3.2rem)] leading-[1.12]">Process & Clarity</h2>
          <p className="reveal reveal-delay-2 mt-5 max-w-md text-sm leading-relaxed text-mute">
            What to expect when commissioning a bespoke interior in Nigeria. We value absolute transparency at every phase.
          </p>
          <Pill onClick={() => setPage("process")} className="mt-8 bg-ink text-white hover:bg-black">
            Learn More About Our Process <Arrow />
          </Pill>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((item, index) => {
            const open = faqOpen === index
            return (
              <div key={item.q} className="reveal py-5">
                <button type="button" className="flex w-full items-start justify-between gap-4 text-left" aria-expanded={open} onClick={() => setFaqOpen(open ? -1 : index)}>
                  <span className="flex gap-4">
                    <span className="text-sm text-mute">{String(index + 1).padStart(2, "0")}</span>
                    <span className="max-w-xl text-[15px] font-medium leading-snug md:text-base">{item.q}</span>
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-lg leading-none">{open ? "−" : "+"}</span>
                </button>
                {open && <p className="mt-4 ml-10 max-w-xl text-sm leading-relaxed text-mute">{item.a}</p>}
              </div>
            )
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-[5vw] pb-20 lg:grid-cols-2 lg:items-center lg:pb-28">
        <div>
          <div className="reveal"><Tag>Private Interior Studio</Tag></div>
          <h2 className="reveal reveal-delay-1 mt-6 font-serif text-[clamp(2rem,4vw,3.3rem)] leading-[1.12]">
            A quieter way to begin a considered home
          </h2>
          <p className="reveal reveal-delay-2 mt-5 max-w-md text-sm leading-relaxed text-mute">
            We study how you live before shaping how your home feels. Spaces that feel calm, personal, and enduring across Nigerian light and climate.
          </p>
          <Pill onClick={() => setPage("start")} className="mt-8 bg-ink text-white hover:bg-black">
            Initiate a Project <Arrow />
          </Pill>
        </div>
        <div className="relative min-h-[380px] sm:min-h-[420px]">
          <img src={imgs.homeA} alt="" className="reveal absolute top-0 right-0 h-[68%] w-[72%] rounded-2xl object-cover shadow-xl" />
          <img src={imgs.cta} alt="" className="reveal reveal-delay-2 absolute bottom-0 left-0 h-[58%] w-[58%] rounded-2xl object-cover shadow-xl" />
        </div>
      </section>
    </main>
  )
}

function StudioPage() {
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

      <section className="mx-auto max-w-[1440px] px-[5vw] py-20 md:py-28">
        <div className="reveal"><Tag>Methodology</Tag></div>
        <h2 className="reveal reveal-delay-1 mt-6 max-w-3xl font-serif text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.2]">
          We transform blank structures into deeply intentional environments shaped by Nigerian climate, context, and the way families actually live.
        </h2>
        <p className="reveal reveal-delay-2 mt-5 max-w-2xl text-sm leading-relaxed text-mute md:text-[15px]">
          Driven by structural precision, custom material palettes, and natural light dynamics, we engineer functional, high-end layouts for Island, Lekki, and Ikoyi living.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {processSteps.map((step, i) => (
            <article key={step.n} className={`reveal reveal-delay-${i + 1} rounded-2xl bg-mist p-6`}>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-xs font-semibold text-mute">{step.n}</span>
              <h3 className="mt-4 text-sm font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-line px-[5vw] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="reveal"><Tag>The Team</Tag></div>
          <h2 className="reveal reveal-delay-1 mt-6 font-serif text-[clamp(2rem,4vw,3rem)]">People behind the quiet rooms</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((person, i) => (
              <article key={person.name} className={`reveal reveal-delay-${i + 1}`}>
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

function ResidencesPage({ setPage }: { setPage: (page: Page) => void }) {
  const featured = residences[0]
  return (
    <main>
      <section className="relative isolate overflow-hidden">
        <img src={featured.image} alt={featured.name} className="absolute inset-0 h-full w-full object-cover anim-fade-in" />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="relative mx-auto grid min-h-[85svh] max-w-[1440px] content-end gap-10 px-[5vw] py-16 pt-28 text-white lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="anim-fade-up">
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-white/75">
              Residences · {featured.place} · {featured.type} · {featured.year}
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.6rem,6vw,5rem)] leading-none">{featured.name}</h1>
            <div className="mt-8 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                ["Bedrooms", featured.beds],
                ["Bathrooms", featured.baths],
                ["Interior", featured.area],
                ["Delivery", featured.year],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[10px] tracking-[0.14em] text-white/65 uppercase">{label}</p>
                  <p className="mt-1 font-serif text-2xl">{value}</p>
                </div>
              ))}
            </div>
            <Pill onClick={() => setPage("start")} className="mt-8 bg-white text-ink hover:bg-mist">
              Start a Project <Arrow dark />
            </Pill>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-[5vw] py-20 md:py-28">
        <div className="reveal"><Tag>Selected Work</Tag></div>
        <h2 className="reveal reveal-delay-1 mt-6 font-serif text-[clamp(2rem,4vw,3.2rem)]">Homes across Lagos</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {residences.map((item, i) => (
            <article key={item.name} className={`reveal reveal-delay-${(i % 3) + 1} group`}>
              <div className="overflow-hidden rounded-2xl">
                <img src={item.image} alt={item.name} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
              </div>
              <p className="mt-4 text-[11px] tracking-[0.12em] text-mute uppercase">{item.place}</p>
              <h3 className="mt-1 font-serif text-2xl">{item.name}</h3>
              <p className="mt-1 text-sm text-mute">{item.type} · {item.year}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

function ProcessPage({ setPage }: { setPage: (page: Page) => void }) {
  const [faqOpen, setFaqOpen] = useState(0)
  return (
    <main>
      <section className="mx-auto max-w-[1440px] px-[5vw] pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="anim-fade-up"><Tag>Methodology</Tag></div>
        <h1 className="anim-fade-up delay-1 mt-6 max-w-2xl font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.1]">
          Process & Clarity
        </h1>
        <p className="anim-fade-up delay-2 mt-5 max-w-xl text-sm leading-relaxed text-mute md:text-[15px]">
          How a Lacro Vale commission moves from first conversation to handover. Absolute transparency at every phase.
        </p>
      </section>

      <section className="mx-auto max-w-[1440px] px-[5vw] pb-16">
        <div className="grid gap-4 md:grid-cols-3">
          {processSteps.map((step, i) => (
            <article key={step.n} className={`reveal reveal-delay-${i + 1} rounded-2xl border border-line p-6`}>
              <span className="text-xs font-semibold tracking-[0.14em] text-mute">{step.n}</span>
              <h2 className="mt-3 font-serif text-2xl">{step.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-mute">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[900px] px-[5vw] pb-12">
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((item, index) => {
            const open = faqOpen === index
            return (
              <div key={item.q} className="reveal py-5">
                <button type="button" className="flex w-full items-start justify-between gap-4 text-left" aria-expanded={open} onClick={() => setFaqOpen(open ? -1 : index)}>
                  <span className="flex gap-4">
                    <span className="text-sm text-mute">{String(index + 1).padStart(2, "0")}</span>
                    <span className="max-w-xl text-[15px] font-medium leading-snug md:text-base">{item.q}</span>
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-lg leading-none">{open ? "−" : "+"}</span>
                </button>
                {open && <p className="mt-4 ml-10 max-w-xl text-sm leading-relaxed text-mute">{item.a}</p>}
              </div>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-[5vw] pb-24">
        <div className="reveal rounded-[1.5rem] bg-mist px-6 py-10 md:px-10 md:py-12">
          <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">Ready to begin?</h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-mute">
            Process explains how we work. Start a Project opens a private inquiry so we can discuss place, timeline, and scope.
          </p>
          <Pill onClick={() => setPage("start")} className="mt-7 bg-ink text-white hover:bg-black">
            Start A Project <Arrow />
          </Pill>
        </div>
      </section>
    </main>
  )
}

function StartPage() {
  const [sent, setSent] = useState(false)

  return (
    <main>
      <section className="mx-auto grid max-w-[1440px] gap-12 px-[5vw] pt-28 pb-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:pt-32 lg:pb-28">
        <div>
          <div className="anim-fade-up"><Tag>Project Inquiry</Tag></div>
          <h1 className="anim-fade-up delay-1 mt-6 font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.08]">
            Start a <span className="italic">project</span>
          </h1>
          <p className="anim-fade-up delay-2 mt-5 max-w-md text-sm leading-relaxed text-mute md:text-[15px]">
            Share a little about your home, location in Nigeria, and timeline. We reply with next steps for a private consultation.
          </p>
          <ul className="anim-fade-up delay-3 mt-8 space-y-3 text-sm text-mute">
            <li className="flex gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />Island, Lekki, Ikoyi, and select mainland commissions</li>
            <li className="flex gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />Full interiors, spatial planning, and material curation</li>
            <li className="flex gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />Typical reply within 2–3 business days</li>
          </ul>
          <img src={imgs.cta} alt="" className="mt-10 hidden aspect-[4/3] w-full rounded-2xl object-cover lg:block" />
        </div>

        <div className="anim-fade-up delay-2 rounded-[1.5rem] border border-line bg-paper p-6 shadow-[0_20px_60px_rgba(20,20,20,0.06)] md:p-8">
          {sent ? (
            <div className="py-10 text-center">
              <p className="font-serif text-3xl">Thank you</p>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-mute">
                Your inquiry is noted. A Lacro Vale studio lead will follow up at the email you shared.
              </p>
              <Pill onClick={() => setSent(false)} className="mt-8 border border-line bg-mist text-ink">
                Send another inquiry
              </Pill>
            </div>
          ) : (
            <form
              className="grid gap-4"
              onSubmit={(event) => {
                event.preventDefault()
                setSent(true)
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
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Project type</span>
                <select required name="type" className="min-h-12 rounded-full border border-line bg-mist px-4 outline-none focus:border-ink" defaultValue="">
                  <option value="" disabled>Select one</option>
                  <option>Full home interiors</option>
                  <option>Apartment / penthouse</option>
                  <option>Single room suite</option>
                  <option>Renovation / restyle</option>
                  <option>Consultation only</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Timeline</span>
                <select name="timeline" className="min-h-12 rounded-full border border-line bg-mist px-4 outline-none focus:border-ink" defaultValue="Flexible">
                  <option>ASAP</option>
                  <option>1–3 months</option>
                  <option>3–6 months</option>
                  <option>6–12 months</option>
                  <option>Flexible</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Tell us about the home</span>
                <textarea required name="brief" rows={5} className="rounded-3xl border border-line bg-mist px-4 py-3 outline-none focus:border-ink" placeholder="Size, rooms, what you want the home to feel like…" />
              </label>
              <Pill className="mt-2 justify-center bg-ink text-white hover:bg-black">
                Submit inquiry <Arrow />
              </Pill>
              <p className="text-center text-xs text-mute">This preview collects your details locally. No payment is taken on this site.</p>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}

function JournalPage() {
  return (
    <main>
      <section className="relative isolate min-h-[70svh] overflow-hidden">
        <img src={imgs.articlesHero} alt="" className="absolute inset-0 h-full w-full object-cover anim-fade-in" />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="relative mx-auto flex min-h-[70svh] max-w-[1440px] flex-col justify-end px-[5vw] pb-16 pt-28 text-white">
          <h1 className="font-serif text-[clamp(2.8rem,8vw,5rem)] font-medium tracking-[-0.03em] anim-fade-up">
            All Articles
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 anim-fade-up delay-1 md:text-[15px]">
            Ideas, materials, and considered approaches that shape how we design interiors for Nigerian homes.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-[5vw] py-16 md:py-24">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {journal.map((item, i) => (
            <article key={item.title} className={`reveal reveal-delay-${(i % 3) + 1} group`}>
              <div className="relative overflow-hidden rounded-2xl">
                <img src={item.image} alt="" className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
              </div>
              <p className="mt-4 text-[11px] tracking-[0.12em] text-mute uppercase">{item.tag} · {item.date}</p>
              <h2 className="mt-2 font-serif text-xl leading-snug md:text-2xl">{item.title}</h2>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const [page, setPage] = useState<Page>("home")

  return (
    <Shell page={page} setPage={setPage} lightHeader={page === "home" || page === "studio" || page === "residences" || page === "journal"}>
      {page === "home" && <Home setPage={setPage} />}
      {page === "studio" && <StudioPage />}
      {page === "residences" && <ResidencesPage setPage={setPage} />}
      {page === "process" && <ProcessPage setPage={setPage} />}
      {page === "journal" && <JournalPage />}
      {page === "start" && <StartPage />}
    </Shell>
  )
}
