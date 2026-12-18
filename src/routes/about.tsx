import { createFileRoute } from "@tanstack/react-router";
import { Icon } from "@/components/icons";
import { CompanyFacts, ContactCta } from "@/components/sections";
import { PageBanner, Reveal, SectionHeading, SmartImage, useSeo } from "@/components/ui";
import { DEFAULTS, useSite } from "@/lib/site-store";

const seo = DEFAULTS.settings.seo.about;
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

export const Route = createFileRoute("/about")({ head, component: About });

function About() {
  useSeo("about");
  const { about, company } = useSite();
  return (
    <>
      <PageBanner
        eyebrow="About us"
        title="Sport, professionally managed"
        text="Who we are, what we believe and how we are registered."
        image="/images/team-huddle.jpg"
        alt="Athletes in a team huddle"
      />

      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Company overview" title={company.name} />
          <Reveal delay={100}>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">{about.overview}</p>
          </Reveal>
        </div>
        <Reveal delay={150}>
          <div className="overflow-hidden rounded-3xl shadow-lift">
            <SmartImage
              src="/images/sports-management.jpg"
              alt="Sprinter leaving the starting blocks"
              className="aspect-[4/3] size-full object-cover"
            />
          </div>
        </Reveal>
      </section>

      <section className="bg-muted">
        <div className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
          <Reveal className="order-last lg:order-first">
            <div className="overflow-hidden rounded-3xl shadow-lift">
              <SmartImage
                src="/images/finish-line.jpg"
                alt="Runner celebrating at a finish line"
                className="aspect-[4/3] size-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Our story" title="A young firm with a clear idea" />
            <Reveal delay={100}>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">{about.story}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-navy lane-texture">
        <div className="container-x grid gap-6 py-24 md:grid-cols-2">
          {[
            { label: "Our vision", icon: "eye", text: about.vision },
            { label: "Our mission", icon: "trophy", text: about.mission },
          ].map((b, i) => (
            <Reveal key={b.label} delay={i * 120}>
              <div className="h-full rounded-3xl border border-paper/10 bg-charcoal p-8 sm:p-10">
                <span className="grid size-12 place-items-center rounded-2xl bg-lime text-navy">
                  <Icon name={b.icon} className="size-6" />
                </span>
                <h2 className="mt-6 text-4xl text-paper">{b.label}</h2>
                <p className="mt-4 text-base leading-relaxed text-steel sm:text-lg">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x py-24">
        <SectionHeading center eyebrow="Our values" title="What guides our work" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {about.values.map((v, i) => {
            const cut = v.indexOf(":");
            const title = cut > 0 ? v.slice(0, cut) : v;
            const text = cut > 0 ? v.slice(cut + 1).trim() : "";
            return (
              <Reveal key={v} delay={(i % 3) * 90}>
                <div className="h-full rounded-3xl border border-border bg-card p-7">
                  <span className="font-display text-4xl font-extrabold text-lime-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-2xl text-navy">{title}</h3>
                  {text ? <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p> : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-muted">
        <div className="container-x grid gap-14 py-24 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Business activities" title="What the firm does" />
            <ul className="mt-8 space-y-4">
              {about.activities.map((a, i) => (
                <Reveal key={a} delay={i * 60}>
                  <li className="flex items-start gap-4 rounded-2xl bg-card p-4 text-sm font-semibold text-navy shadow-xs">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-lime">
                      <Icon name="check" className="size-4" />
                    </span>
                    {a}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Philosophy" title="Professional sports management" />
            <Reveal delay={100}>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">{about.philosophy}</p>
              <div className="mt-8 overflow-hidden rounded-3xl shadow-lift">
                <SmartImage
                  src="/images/event-management.jpg"
                  alt="Event coordinator overseeing a race venue setup"
                  className="aspect-[16/10] size-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <div className="grid gap-10 rounded-3xl bg-navy p-8 sm:p-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading
            dark
            eyebrow="Corporate information"
            title="Registered details"
            text="As recorded with the Registrar of Companies, Pune."
          />
          <Reveal delay={120}>
            <CompanyFacts dark />
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
