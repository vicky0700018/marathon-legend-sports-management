import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/icons";
import { ContactCta } from "@/components/sections";
import { PageBanner, Reveal, SmartImage, btnDark, useSeo } from "@/components/ui";
import { DEFAULTS, useSite } from "@/lib/site-store";

const seo = DEFAULTS.settings.seo.services;
const head = () => ({
  meta: [
    { title: seo.title },
    { name: "description", content: seo.description },
    { property: "og:title", content: seo.title },
    { property: "og:description", content: seo.description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});

export const Route = createFileRoute("/services")({ head, component: Services });

function Services() {
  useSeo("services");
  const { services } = useSite();
  return (
    <>
      <PageBanner
        eyebrow="Our services"
        title="Management for every side of sport"
        text="From a single event to the daily running of a facility, each service is planned, staffed and delivered with the same care."
        image="/images/track-infra.jpg"
        alt="Curved lanes of an athletics running track"
      />

      <nav aria-label="Services on this page" className="border-b border-border bg-card">
        <ul className="container-x flex gap-2 overflow-x-auto py-4">
          {services.map((s) => (
            <li key={s.id} className="shrink-0">
              <Link
                to="/services"
                hash={s.id}
                className="block rounded-full border border-border px-4 py-2 text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:border-navy hover:bg-navy hover:text-paper"
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-x divide-y divide-border">
        {services.length === 0 ? (
          <p className="py-24 text-center text-muted-foreground">No services have been added yet.</p>
        ) : null}
        {services.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            className="grid scroll-mt-24 items-center gap-10 py-20 lg:grid-cols-2 lg:gap-16"
          >
            <Reveal className={i % 2 === 1 ? "lg:order-last" : ""}>
              <div className="group relative overflow-hidden rounded-3xl shadow-lift">
                <SmartImage
                  src={s.image}
                  alt={s.title}
                  priority={i === 0}
                  className="aspect-[4/3] size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 rounded-full bg-lime px-4 py-1.5 font-display text-xl font-extrabold text-navy">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="text-4xl text-navy sm:text-5xl">{s.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{s.description}</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="eyebrow font-sans text-lime-deep">Key features</h3>
                  <ul className="mt-4 space-y-3">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm font-medium text-navy">
                        <Icon name="check" className="mt-0.5 size-4 shrink-0 text-lime-deep" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="eyebrow font-sans text-lime-deep">Benefits</h3>
                  <ul className="mt-4 space-y-3">
                    {s.benefits.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm font-medium text-navy">
                        <Icon name="star" className="mt-0.5 size-4 shrink-0 text-lime-deep" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <Link to="/contact" search={{ subject: s.title }} className={`${btnDark} mt-9`}>
                Enquire About This Service
                <Icon name="arrow" className="size-4" />
              </Link>
            </Reveal>
          </section>
        ))}
      </div>

      <ContactCta />
    </>
  );
}
