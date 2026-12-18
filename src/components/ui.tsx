import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useSite, type PageKey } from "@/lib/site-store";

export const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold uppercase tracking-wider transition duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60";
export const btnLime = `${btnBase} bg-lime text-navy shadow-glow hover:brightness-105`;
export const btnGhost = `${btnBase} border border-paper/35 text-paper hover:border-lime hover:text-lime`;
export const btnDark = `${btnBase} bg-navy text-paper hover:bg-charcoal`;

const FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#101827"/><g stroke="#C6F135" stroke-opacity=".35" stroke-width="2" fill="none"><path d="M-50 520C200 380 600 380 850 520"/><path d="M-50 460C200 320 600 320 850 460"/><path d="M-50 400C200 260 600 260 850 400"/></g><text x="400" y="200" fill="#A7B0BE" font-family="Arial, sans-serif" font-size="26" text-anchor="middle">Image unavailable</text></svg>`,
  );

/** Image with a built-in fallback so a broken link never leaves an empty box. */
export function SmartImage({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    setFailed(false);
    const el = ref.current;
    // Catches an error that fired before the page became interactive.
    if (el && el.complete && el.naturalWidth === 0 && src) setFailed(true);
  }, [src]);
  return (
    <img
      ref={ref}
      src={failed || !src ? FALLBACK : src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function useInView<T extends Element>(threshold = 0.12) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, seen };
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, seen } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${seen ? "is-visible" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function Counter({ value }: { value: number }) {
  const { ref, seen } = useInView<HTMLSpanElement>(0.4);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1100);
      setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, value]);
  return <span ref={ref}>{String(shown).padStart(2, "0")}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  dark = false,
  center = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`eyebrow flex items-center gap-3 ${center ? "justify-center" : ""} ${dark ? "text-lime" : "text-lime-deep"}`}>
        <span className="h-px w-8 bg-current" />
        {eyebrow}
      </p>
      <h2 className={`mt-4 text-4xl sm:text-5xl lg:text-6xl ${dark ? "text-paper" : "text-navy"}`}>
        {title}
      </h2>
      {text ? (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-steel" : "text-muted-foreground"}`}>
          {text}
        </p>
      ) : null}
    </Reveal>
  );
}

export function DemoBadge({ label = "Sample" }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-lime px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-navy">
      {label}
    </span>
  );
}

export function PageBanner({
  eyebrow,
  title,
  text,
  image,
  alt,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <SmartImage
        src={image}
        alt={alt}
        priority
        className="absolute inset-0 -z-20 size-full object-cover animate-slow-zoom"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/85 to-navy/40" />
      <div className="absolute inset-0 -z-10 lane-texture" />
      <div className="container-x pb-16 pt-36 sm:pb-24 sm:pt-44">
        <p className="eyebrow flex items-center gap-3 text-lime animate-rise">
          <span className="h-px w-8 bg-current" />
          {eyebrow}
        </p>
        <h1
          className="mt-4 max-w-4xl text-5xl text-paper sm:text-7xl animate-rise"
          style={{ animationDelay: "120ms" }}
        >
          {title}
        </h1>
        <p
          className="mt-5 max-w-2xl text-base leading-relaxed text-steel sm:text-lg animate-rise"
          style={{ animationDelay: "240ms" }}
        >
          {text}
        </p>
      </div>
    </section>
  );
}

/** Keeps the browser tab title and description in step with what the admin saved. */
export function useSeo(page: PageKey) {
  const seo = useSite().settings.seo[page];
  useEffect(() => {
    if (seo.title) document.title = seo.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && seo.description) meta.setAttribute("content", seo.description);
  }, [seo.title, seo.description]);
}
