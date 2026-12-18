import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/icons";
import { CompanyFacts, ContactCta, EventCard, ServiceCard } from "@/components/sections";
import { Counter, Reveal, SectionHeading, SmartImage, btnDark, btnGhost, btnLime, useSeo } from "@/components/ui";
import { DEFAULTS, useSite } from "@/lib/site-store";

const seo = DEFAULTS.settings.seo.home;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const WHY = [
  { icon: "shield", title: "Professional Management", text: "Documented plans, defined roles and accountable delivery on every assignment." },
  { icon: "bolt", title: "Sports-Focused Approach", text: "Decisions are made around the sport, the athletes and the people taking part." },
  { icon: "star", title: "Quality Experiences", text: "We care about how an event or facility feels for participants, not only how it runs." },
  { icon: "calendar", title: "Event Coordination", text: "Schedules, crews, venues and communication brought together in one plan." },
  { icon: "building", title: "Facility Management", text: "Structured routines for bookings, upkeep and safety at sports facilities." },
  { icon: "heart", title: "Customer Satisfaction", text: "We listen, respond and review, so that each engagement improves on the last." },
];

const STEPS = [
  { title: "Understand Requirements", text: "We start by listening: your goals, audience, venue, timeline and constraints." },
  { title: "Plan & Strategize", text: "We turn requirements into a clear plan with formats, schedules, roles and budgets." },
  { title: "Execute & Manage", text: "Our team coordinates people, venues and logistics, and manages the day as it unfolds." },
  { title: "Deliver Sporting Experiences", text: "We deliver the experience, then review what worked and what can be better next time." },
];

function Hero() {
  const { settings, company } = useSite();
  const bg = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (bg.current && window.scrollY < window.innerHeight * 1.2) {
          bg.current.style.transform = `translate3d(0, ${window.scrollY * 0.25}px, 0)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const lines = settings.heroHeadline.split(/(?<=[.!?])\s+/).filter(Boolean);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-navy">
      <div ref={bg} className="absolute inset-0 -z-20 will-change-transform">
        <SmartImage
          src={settings.heroImage}
          alt="Marathon runners racing through a city at sunrise"
          priority
          className="size-full object-cover animate-slow-zoom"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/70 to-navy/30" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy/85 via-navy/30 to-transparent" />

      <div className="container-x pb-10 pt-32 sm:pb-14">
        <p className="eyebrow flex items-center gap-3 text-lime animate-rise">
          <span className="h-px w-10 bg-current" />
          Sports Management · Pune, India
        </p>
        <h1 className="mt-5 max-w-5xl text-[clamp(3rem,11vw,8.5rem)] font-extrabold leading-[0.9] text-paper">
          {lines.map((line, i) => (
            <span
              key={i}
              className={`block animate-rise ${i === lines.length - 1 && lines.length > 1 ? "text-lime" : ""}`}
              style={{ animationDelay: `${120 + i * 140}ms` }}
            >
              {line}
            </span>
          ))}
        </h1>
        <p
          className="mt-7 max-w-xl text-base leading-relaxed text-paper/85 sm:text-lg animate-rise"
          style={{ animationDelay: "420ms" }}
        >
          {settings.heroText}
        </p>
        <div className="mt-9 flex flex-wrap gap-4 animate-rise" style={{ animationDelay: "540ms" }}>
          <Link to="/services" className={btnLime}>
            Explore Our Services
            <Icon name="arrow" className="size-4" />
          </Link>
          <Link to="/contact" className={btnGhost}>
            Contact Us
          </Link>
        </div>

        <dl
          className="mt-14 grid max-w-3xl grid-cols-1 gap-x-10 gap-y-4 border-t border-paper/15 pt-6 sm:grid-cols-3 animate-rise"
          style={{ animationDelay: "680ms" }}
        >
          {[
            ["LLPIN", company.llpin],
            ["Status", company.status],
            ["Incorporated", company.incorporation],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="eyebrow text-steel">{k}</dt>
              <dd className="mt-1 font-display text-2xl font-bold uppercase text-paper">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Home() {
  useSeo("home");
  const { settings, about, services, facilities, events, gallery } = useSite();
  const showcase = facilities.slice(0, 5);
  const galleryPreview = gallery.slice(0, 6);

  return (
    <>
      <Hero />

      {/* Company introduction */}
      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-2 lg:py-32">
        <div>
          <SectionHeading eyebrow="Who we are" title={settings.introHeading} />
          <Reveal delay={100}>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {settings.introText}
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {about.activities.map((a) => (
                <li key={a} className="flex items-start gap-3 text-sm font-semibold text-navy">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-lime text-navy">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {a}
                </li>
              ))}
            </ul>
            <Link to="/about" className={`${btnDark} mt-9`}>
              More About Us
              <Icon name="arrow" className="size-4" />
            </Link>
          </Reveal>
        </div>
        <Reveal delay={150} className="relative">
          <div className="overflow-hidden rounded-3xl shadow-lift">
            <SmartImage
              src="/images/team-huddle.jpg"
              alt="Athletes in a team huddle under stadium lights"
              className="aspect-[4/3] size-full object-cover"
            />
          </div>
          <div className="relative -mt-16 ml-auto w-[92%] rounded-3xl bg-navy p-6 shadow-lift sm:-mt-24 sm:w-4/5 sm:p-8">
            <p className="eyebrow text-lime">Company registration</p>
            <div className="mt-3">
              <CompanyFacts dark />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Live counts taken from the site's own content */}
      <section className="bg-charcoal lane-texture">
        <div className="container-x py-14">
          <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              [services.length, "Service lines"],
              [facilities.length, "Facility categories"],
              [events.length, "Sample events listed"],
              [gallery.length, "Gallery images"],
            ].map(([n, label]) => (
              <div key={String(label)}>
                <dd className="font-display text-6xl font-extrabold text-lime sm:text-7xl">
                  <Counter value={Number(n)} />
                </dd>
                <dt className="mt-1 text-sm font-semibold text-steel">{label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs text-steel/70">Counts reflect the content currently on this demo website.</p>
        </div>
      </section>

      {/* Core services */}
      <section className="container-x py-24 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Our core services"
            title="Everything sport needs, managed"
            text="Six service lines covering management, events, facilities, tournaments, recreation and programmes."
          />
          <Link to="/services" className={btnDark}>
            All Services
          </Link>
        </div>
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </section>

      {/* Sports & facilities showcase */}
      <section className="bg-navy">
        <div className="container-x py-24 lg:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              dark
              eyebrow="Sports & facilities"
              title="Spaces where sport happens"
              text="Grounds, stadiums, training environments and recreational spaces: the settings we are set up to operate and manage."
            />
            <Link to="/sports-facilities" className={btnGhost}>
              View Facilities
            </Link>
          </div>
          <div className="mt-14 grid auto-rows-[15rem] gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {showcase.map((f, i) => (
              <Reveal
                key={f.id}
                delay={i * 80}
                className={i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}
              >
                <Link
                  to="/sports-facilities"
                  hash={f.id}
                  className="group relative block size-full overflow-hidden rounded-3xl"
                >
                  <SmartImage
                    src={f.image}
                    alt={f.title}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="eyebrow text-lime">{f.category}</p>
                    <h3 className={`mt-2 text-paper ${i === 0 ? "text-4xl" : "text-2xl"}`}>{f.title}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="container-x py-24 lg:py-32">
        <SectionHeading
          center
          eyebrow="Why choose us"
          title={settings.whyHeading}
          text="These are the principles we work by. They describe our approach rather than awards or past results."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 90}>
              <div className="group h-full rounded-3xl border border-border bg-card p-7 transition duration-500 hover:-translate-y-1 hover:bg-navy hover:shadow-lift">
                <span className="grid size-12 place-items-center rounded-2xl bg-navy text-lime transition-colors duration-500 group-hover:bg-lime group-hover:text-navy">
                  <Icon name={w.icon} className="size-6" />
                </span>
                <h3 className="mt-6 text-2xl text-navy transition-colors duration-500 group-hover:text-paper">
                  {w.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground transition-colors duration-500 group-hover:text-steel">
                  {w.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section className="bg-charcoal lane-texture">
        <div className="container-x py-24 lg:py-32">
          <SectionHeading dark eyebrow="Our approach" title="Four steps from brief to final whistle" />
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 120}>
                <li className="relative border-t-2 border-paper/15 pt-6">
                  <span className="absolute -top-0.5 left-0 h-0.5 w-16 bg-lime" />
                  <span className="font-display text-7xl font-extrabold leading-none text-paper/15">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-2xl text-paper">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Events preview */}
      <section className="container-x py-24 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Events & activities"
            title="A look at what we can run"
            text="The events below are sample listings for demonstration. They are not past or scheduled events."
          />
          <Link to="/events-gallery" className={btnDark}>
            All Events
          </Link>
        </div>
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((e, i) => (
            <EventCard key={e.id} event={e} index={i} />
          ))}
        </div>
      </section>

      {/* Gallery preview */}
      <section className="bg-muted">
        <div className="container-x py-24 lg:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Gallery" title="Sport in pictures" />
            <Link to="/events-gallery" hash="gallery" className={btnDark}>
              Open Gallery
            </Link>
          </div>
          <div className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-4 sm:auto-rows-[14rem] lg:grid-cols-4">
            {galleryPreview.map((g, i) => (
              <Reveal
                key={g.id}
                delay={i * 70}
                className={i === 0 ? "col-span-2 row-span-2" : i >= 3 ? "col-span-2" : ""}
              >
                <Link
                  to="/events-gallery"
                  hash="gallery"
                  className="group relative block size-full overflow-hidden rounded-2xl"
                >
                  <SmartImage
                    src={g.image}
                    alt={g.title}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-end bg-linear-to-t from-navy/80 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="text-sm font-bold text-paper">{g.title}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
