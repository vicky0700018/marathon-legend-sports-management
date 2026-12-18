import { Link } from "@tanstack/react-router";
import { Icon } from "./icons";
import { DemoBadge, Reveal, SmartImage, btnLime } from "./ui";
import { formatDate, useSite, type EventItem, type Service } from "@/lib/site-store";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Reveal delay={(index % 3) * 90} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-lift transition duration-500 hover:-translate-y-1.5">
        <div className="relative aspect-[4/3] overflow-hidden">
          <SmartImage
            src={service.image}
            alt={service.title}
            className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-navy/70 to-transparent" />
          <span className="absolute bottom-4 left-5 font-display text-5xl font-extrabold text-lime">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-2xl text-navy">{service.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{service.short}</p>
          <Link
            to="/services"
            hash={service.id}
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-navy transition-colors hover:text-lime-deep"
          >
            Learn More
            <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}

export function EventCard({ event, index }: { event: EventItem; index: number }) {
  return (
    <Reveal delay={(index % 3) * 90} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-lift">
        <div className="relative aspect-[16/10] overflow-hidden">
          <SmartImage
            src={event.image}
            alt={event.title}
            className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute left-4 top-4 flex gap-2">
            <DemoBadge label="Sample" />
            <span className="rounded-full bg-navy/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-paper">
              {event.type}
            </span>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="calendar" className="size-4 text-lime-deep" />
              {formatDate(event.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Icon name="pin" className="size-4 text-lime-deep" />
              {event.location}
            </span>
          </p>
          <h3 className="mt-3 text-2xl text-navy">{event.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{event.description}</p>
        </div>
      </article>
    </Reveal>
  );
}

export function ContactCta() {
  const { settings } = useSite();
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <SmartImage
        src="/images/stadium.jpg"
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/80 to-navy/30" />
      <div className="container-x py-24 sm:py-32">
        <Reveal className="max-w-3xl">
          <h2 className="text-5xl text-paper sm:text-7xl">{settings.ctaHeadline}</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-steel sm:text-lg">
            {settings.ctaText}
          </p>
          <Link to="/contact" className={`${btnLime} mt-9`}>
            Get In Touch
            <Icon name="arrow" className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function CompanyFacts({ dark = false }: { dark?: boolean }) {
  const { company } = useSite();
  const rows = [
    ["Name", company.name],
    ["LLPIN", company.llpin],
    ["Status", company.status],
    ["Date of Incorporation", company.incorporation],
    ["Registrar", company.registrar],
    ["Registered Office", company.office],
  ] as const;
  return (
    <dl className={`divide-y ${dark ? "divide-paper/10" : "divide-border"}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 py-3 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
          <dt className={`text-xs font-bold uppercase tracking-widest ${dark ? "text-steel" : "text-muted-foreground"}`}>
            {k}
          </dt>
          <dd className={`text-sm font-semibold ${dark ? "text-paper" : "text-navy"}`}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
