import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/icons";
import { ContactCta, EventCard } from "@/components/sections";
import { PageBanner, Reveal, SectionHeading, SmartImage, useSeo } from "@/components/ui";
import { DEFAULTS, EVENT_TYPES, useSite, type GalleryItem } from "@/lib/site-store";

const seo = DEFAULTS.settings.seo.events;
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

type Search = { type?: string; category?: string };

export const Route = createFileRoute("/events-gallery")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const out: Search = {};
    const type = s["type"];
    const category = s["category"];
    if (typeof type === "string" && type) out.type = type;
    if (typeof category === "string" && category) out.category = category;
    return out;
  },
  head,
  component: EventsGallery,
});

function Chips({
  options,
  value,
  onChange,
  label,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {["All", ...options].map((o) => {
        const active = (o === "All" && !value) || o === value;
        return (
          <button
            key={o}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o === "All" ? "" : o)}
            className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition duration-300 ${
              active
                ? "border-navy bg-navy text-lime"
                : "border-border bg-card text-navy hover:border-navy"
            }`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

function Lightbox({
  items,
  index,
  onClose,
  onMove,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onMove: (step: number) => void;
}) {
  const item = items[index];
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onMove]);
  if (!item) return null;
  const nav =
    "grid size-11 shrink-0 place-items-center rounded-full border border-paper/25 text-paper transition-colors hover:border-lime hover:text-lime";
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[60] flex flex-col bg-navy/95 p-4 backdrop-blur-sm animate-fade sm:p-8"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 text-paper">
        <p className="min-w-0 truncate text-sm font-semibold">
          {item.title} <span className="text-steel">· {item.category}</span>
        </p>
        <button type="button" aria-label="Close image" className={nav} onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center gap-3 py-4 sm:gap-6">
        <button
          type="button"
          aria-label="Previous image"
          className={nav}
          onClick={(e) => {
            e.stopPropagation();
            onMove(-1);
          }}
        >
          <Icon name="left" />
        </button>
        <SmartImage
          key={item.id}
          src={item.image}
          alt={item.title}
          priority
          className="max-h-full min-w-0 max-w-full rounded-2xl object-contain shadow-lift animate-pop"
        />
        <button
          type="button"
          aria-label="Next image"
          className={nav}
          onClick={(e) => {
            e.stopPropagation();
            onMove(1);
          }}
        >
          <Icon name="right" />
        </button>
      </div>
      <p className="text-center text-xs text-steel">
        {index + 1} / {items.length}
      </p>
    </div>
  );
}

function EventsGallery() {
  useSeo("events");
  const { events, gallery, galleryCategories } = useSite();
  const { type = "", category = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [open, setOpen] = useState<number | null>(null);

  const setFilter = (key: "type" | "category", value: string) => {
    void navigate({
      to: ".",
      search: (prev) => {
        const next: Search = { ...prev };
        if (value) next[key] = value;
        else delete next[key];
        return next;
      },
      replace: true,
      resetScroll: false,
    });
  };

  const shownEvents = type ? events.filter((e) => e.type === type) : events;
  const shownGallery = category ? gallery.filter((g) => g.category === category) : gallery;
  const types = Array.from(new Set([...EVENT_TYPES, ...events.map((e) => e.type)]));

  const close = useCallback(() => setOpen(null), []);
  const move = useCallback(
    (step: number) =>
      setOpen((i) => (i === null ? i : (i + step + shownGallery.length) % shownGallery.length)),
    [shownGallery.length],
  );

  return (
    <>
      <PageBanner
        eyebrow="Events & gallery"
        title="Race days, match nights and open mornings"
        text="Sample events, tournaments and recreational activities, with a gallery of sport in pictures."
        image="/images/finish-line.jpg"
        alt="Runner crossing a finish line with arms raised"
      />

      <section className="container-x py-24">
        <div className="rounded-2xl border border-lime-deep/30 bg-lime/15 px-5 py-4 text-sm font-medium text-navy">
          <strong className="font-bold">Demo content:</strong> the events and activities on this page are
          samples created for this demonstration website. They are not past or scheduled events.
        </div>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Showcase" title="Events, tournaments & activities" />
          <Chips options={types} value={type} onChange={(v) => setFilter("type", v)} label="Filter events by type" />
        </div>
        {shownEvents.length === 0 ? (
          <p className="mt-14 rounded-3xl bg-muted p-10 text-center text-muted-foreground">
            No events in this category yet.
          </p>
        ) : (
          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {shownEvents.map((e, i) => (
              <EventCard key={e.id} event={e} index={i} />
            ))}
          </div>
        )}
      </section>

      <section id="gallery" className="scroll-mt-20 bg-muted">
        <div className="container-x py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Gallery" title="Sport in pictures" text="Illustrative photography. Select an image to view it larger." />
            <Chips
              options={galleryCategories}
              value={category}
              onChange={(v) => {
                setOpen(null);
                setFilter("category", v);
              }}
              label="Filter gallery by category"
            />
          </div>
          {shownGallery.length === 0 ? (
            <p className="mt-14 rounded-3xl bg-card p-10 text-center text-muted-foreground">
              No images in this category yet.
            </p>
          ) : (
            <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {shownGallery.map((g, i) => (
                <li key={g.id}>
                  <Reveal delay={(i % 4) * 60}>
                    <button
                      type="button"
                      onClick={() => setOpen(i)}
                      aria-label={`View image: ${g.title}`}
                      className="group relative block aspect-square w-full overflow-hidden rounded-2xl"
                    >
                      <SmartImage
                        src={g.image}
                        alt={g.title}
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <span className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-navy/85 via-navy/10 to-transparent p-4 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <span className="eyebrow text-lime">{g.category}</span>
                        <span className="mt-1 text-sm font-bold text-paper">{g.title}</span>
                      </span>
                      <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-navy/70 text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <Icon name="expand" className="size-4" />
                      </span>
                    </button>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {open !== null ? <Lightbox items={shownGallery} index={open} onClose={close} onMove={move} /> : null}

      <ContactCta />
    </>
  );
}
