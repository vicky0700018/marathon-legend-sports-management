import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/icons";
import { ContactCta } from "@/components/sections";
import { PageBanner, Reveal, SectionHeading, SmartImage, btnDark, useSeo } from "@/components/ui";
import { DEFAULTS, useSite } from "@/lib/site-store";

const seo = DEFAULTS.settings.seo.facilities;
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

export const Route = createFileRoute("/sports-facilities")({ head, component: Facilities });

function Facilities() {
  useSeo("facilities");
  const { facilities } = useSite();
  return (
    <>
      <PageBanner
        eyebrow="Sports & facilities"
        title="Grounds, arenas and places to play"
        text="The kinds of sports and recreational infrastructure we are set up to operate and manage."
        image="/images/stadium.jpg"
        alt="Large stadium with a striped pitch at dusk"
      />

      <section className="container-x py-24">
        <SectionHeading
          eyebrow="What we manage"
          title="Infrastructure that is ready for sport"
          text="The photographs on this page are illustrative. They show the categories of facility we work with, not specific venues operated by the firm."
        />
        {facilities.length === 0 ? (
          <p className="mt-14 text-muted-foreground">No facilities have been added yet.</p>
        ) : null}
        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {facilities.map((f, i) => (
            <Reveal key={f.id} delay={(i % 2) * 110} className={i % 3 === 0 ? "md:col-span-2" : ""}>
              <article
                id={f.id}
                className={`group grid scroll-mt-24 overflow-hidden rounded-3xl bg-card shadow-lift ${
                  i % 3 === 0 ? "lg:grid-cols-[1.4fr_1fr]" : ""
                }`}
              >
                <div className="relative overflow-hidden">
                  <SmartImage
                    src={f.image}
                    alt={f.title}
                    priority={i === 0}
                    className={`size-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      i % 3 === 0 ? "aspect-[16/10] lg:aspect-auto lg:min-h-[26rem]" : "aspect-[16/10]"
                    }`}
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-navy/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-lime">
                    {f.category}
                  </span>
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-9">
                  <h2 className="text-3xl text-navy sm:text-4xl">{f.title}</h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{f.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {f.highlights.map((h) => (
                      <li
                        key={h}
                        className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-navy"
                      >
                        <Icon name="check" className="size-3.5 text-lime-deep" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-navy">
        <div className="container-x grid items-center gap-12 py-24 lg:grid-cols-2">
          <div>
            <SectionHeading
              dark
              eyebrow="How we operate"
              title="Ready before the first player arrives"
              text="Facility operations are built on routine: opening checks, surface and equipment care, booking discipline and clear communication with users."
            />
            <Reveal delay={120}>
              <Link to="/services" hash="sports-facility-operations" className={`${btnDark} mt-9 border border-paper/25`}>
                Facility Operations Service
                <Icon name="arrow" className="size-4" />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={150} className="grid grid-cols-2 gap-4">
            <SmartImage
              src="/images/facility-operations.jpg"
              alt="Indoor multi-sport arena"
              className="aspect-[3/4] size-full rounded-3xl object-cover"
            />
            <SmartImage
              src="/images/track-infra.jpg"
              alt="Athletics track and grandstand"
              className="mt-10 aspect-[3/4] size-full rounded-3xl object-cover"
            />
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
