import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { SmartImage } from "./ui";
import { telLink, useSite, webLink, whatsappLink } from "@/lib/site-store";
import { dismissToast, toast, useToasts } from "@/lib/toast";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/sports-facilities", label: "Sports & Facilities" },
  { to: "/events-gallery", label: "Events & Gallery" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Logo({ compact = false }: { compact?: boolean }) {
  const { settings } = useSite();
  return (
    <span className="flex items-center gap-3">
      {settings.logoImage ? (
        <SmartImage
          src={settings.logoImage}
          alt=""
          priority
          className="size-11 shrink-0 rounded-xl object-cover"
        />
      ) : (
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lime font-display text-xl font-extrabold tracking-tight text-navy">
          369
        </span>
      )}
      {compact ? null : (
        <span className="min-w-0 leading-none">
          <span className="block truncate font-display text-xl font-bold uppercase tracking-wide text-paper">
            {settings.logoLine1}
          </span>
          <span className="mt-1 block truncate text-[10px] font-bold uppercase tracking-[0.28em] text-lime">
            {settings.logoLine2}
          </span>
        </span>
      )}
    </span>
  );
}

export function Header() {
  const { services } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkCls =
    "relative py-2 text-[13px] font-bold uppercase tracking-wider text-paper/80 transition-colors hover:text-lime after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-lime after:transition-transform after:duration-300 hover:after:scale-x-100";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? "bg-navy/95 shadow-lift backdrop-blur-md"
          : "bg-linear-to-b from-navy/80 to-transparent"
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between gap-4 py-3">
        <Link to="/" aria-label="Marathon Legend 369 Management LLP — home" className="min-w-0">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {NAV.map((n) =>
            n.to === "/services" ? (
              <div key={n.to} className="group relative">
                <Link
                  to={n.to}
                  className={`${linkCls} inline-flex items-center gap-1`}
                  activeProps={{ className: "text-lime after:scale-x-100", "aria-current": "page" }}
                >
                  {n.label}
                  <Icon name="chevron" className="size-3.5 transition-transform duration-300 group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <ul className="overflow-hidden rounded-2xl border border-paper/10 bg-charcoal p-2 shadow-lift">
                    {services.map((s) => (
                      <li key={s.id}>
                        <Link
                          to="/services"
                          hash={s.id}
                          className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-paper/80 transition-colors hover:bg-paper/5 hover:text-lime"
                        >
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={n.to}
                to={n.to}
                className={linkCls}
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{ className: "text-lime after:scale-x-100", "aria-current": "page" }}
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-paper/25 text-paper transition-colors hover:border-lime hover:text-lime lg:hidden"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="min-h-0" hidden={!open}>
          <ul className="container-x flex max-h-[calc(100dvh-5rem)] flex-col gap-1 overflow-y-auto pb-8 pt-2">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: n.to === "/" }}
                  className="flex items-center justify-between border-b border-paper/10 py-4 font-display text-2xl font-bold uppercase tracking-wide text-paper"
                  activeProps={{ className: "text-lime", "aria-current": "page" }}
                >
                  {n.label}
                  <Icon name="arrow" className="size-5 text-lime" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

const SOCIALS = [
  { key: "instagram", label: "Instagram", icon: "instagram" },
  { key: "facebook", label: "Facebook", icon: "facebook" },
  { key: "linkedin", label: "LinkedIn", icon: "linkedin" },
  { key: "youtube", label: "YouTube", icon: "youtube" },
] as const;

const NOT_SET = "Not provided yet — demo placeholder. Add it in Admin → Contact Information.";

export function Footer() {
  const { settings, services, company, contact } = useSite();
  const quick = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/sports-facilities", label: "Sports & Facilities" },
    { to: "/events-gallery", label: "Events & Gallery" },
    { to: "/contact", label: "Contact Us" },
    { to: "/privacy-policy", label: "Privacy Policy" },
    { to: "/terms", label: "Terms of Use" },
  ] as const;
  const h = "eyebrow text-lime";
  const a = "text-sm text-steel transition-colors hover:text-lime";
  return (
    <footer className="relative bg-charcoal text-paper">
      <div className="absolute inset-0 lane-texture" aria-hidden />
      <div className="container-x relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" aria-label="Home" className="inline-block">
            <Logo />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-steel">{settings.footerText}</p>
          <ul className="mt-6 flex gap-3" aria-label="Social media">
            {SOCIALS.map((s) => {
              const href = webLink(contact[s.key]);
              const cls =
                "grid size-10 place-items-center rounded-full border border-paper/15 transition duration-300";
              return (
                <li key={s.key}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={s.label}
                      className={`${cls} text-paper hover:-translate-y-0.5 hover:border-lime hover:text-lime`}
                    >
                      <Icon name={s.icon} className="size-4.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      aria-label={`${s.label} (not provided)`}
                      title={`${s.label}: not provided`}
                      onClick={() => toast.info(`${s.label}: ${NOT_SET}`)}
                      className={`${cls} text-steel/60 hover:text-steel`}
                    >
                      <Icon name={s.icon} className="size-4.5" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Quick links">
          <p className={h}>Quick Links</p>
          <ul className="mt-5 space-y-3">
            {quick.map((q) => (
              <li key={q.to}>
                <Link to={q.to} className={a}>
                  {q.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <p className={h}>Services</p>
          <ul className="mt-5 space-y-3">
            {services.slice(0, 7).map((s) => (
              <li key={s.id}>
                <Link to="/services" hash={s.id} className={a}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={h}>Company Details</p>
          <dl className="mt-5 space-y-2 text-sm text-steel">
            <div className="flex gap-2">
              <dt className="font-semibold text-paper">LLPIN:</dt>
              <dd>{company.llpin}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-paper">Status:</dt>
              <dd>{company.status}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-paper">Incorporated:</dt>
              <dd>{company.incorporation}</dd>
            </div>
          </dl>
          <p className={`${h} mt-8`}>Contact</p>
          <ul className="mt-5 space-y-3 text-sm text-steel">
            <li className="flex gap-3">
              <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-lime" />
              <span>{contact.address}</span>
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className="mt-0.5 size-4 shrink-0 text-lime" />
              {telLink(contact.phone) ? (
                <a href={telLink(contact.phone)} className="hover:text-lime">
                  {contact.phone}
                </a>
              ) : (
                <span>Phone: Not Provided</span>
              )}
            </li>
            <li className="flex gap-3">
              <Icon name="mail" className="mt-0.5 size-4 shrink-0 text-lime" />
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className="break-all hover:text-lime">
                  {contact.email}
                </a>
              ) : (
                <span>Email: Not Provided</span>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-paper/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-steel sm:flex-row">
          <p>© {company.name}. All rights reserved.</p>
          <p>Designed and development by SOSynch Ai Tech</p>
          <Link to="/admin/login" className="font-semibold text-paper/80 underline-offset-4 hover:text-lime hover:underline">
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function FloatingContact() {
  const { contact } = useSite();
  const items = [
    { label: "Instagram", icon: "instagram", href: webLink(contact.instagram), external: true, tone: "bg-charcoal text-paper" },
    { label: "WhatsApp", icon: "whatsapp", href: whatsappLink(contact.whatsapp), external: true, tone: "bg-lime text-navy" },
    { label: "Call", icon: "phone", href: telLink(contact.phone), external: false, tone: "bg-navy text-lime" },
  ];
  const cls =
    "group relative grid size-12 place-items-center rounded-full border border-paper/15 shadow-lift transition duration-300 hover:-translate-y-1 hover:scale-105 sm:size-13";
  const tip =
    "pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-paper opacity-0 shadow-lift transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:block";
  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-3 sm:bottom-6 sm:right-6" aria-label="Quick contact">
      {items.map((i) =>
        i.href ? (
          <a
            key={i.label}
            href={i.href}
            aria-label={i.label}
            className={`${cls} ${i.tone}`}
            {...(i.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
          >
            <Icon name={i.icon} />
            <span className={tip}>{i.label}</span>
          </a>
        ) : (
          <button
            key={i.label}
            type="button"
            aria-label={`${i.label} (demo placeholder)`}
            onClick={() => toast.info(`${i.label}: ${NOT_SET}`)}
            className={`${cls} ${i.tone}`}
          >
            <Icon name={i.icon} />
            <span className={tip}>{i.label} · demo placeholder</span>
          </button>
        ),
      )}
    </div>
  );
}

export function Toaster() {
  const toasts = useToasts();
  return (
    <div
      className="pointer-events-none fixed inset-x-4 top-4 z-[70] flex flex-col items-end gap-2 sm:left-auto sm:right-6 sm:top-6 sm:w-96"
      role="status"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-sm font-medium shadow-lift animate-pop ${
            t.kind === "error"
              ? "border-destructive/40 bg-destructive text-destructive-foreground"
              : "border-paper/10 bg-navy text-paper"
          }`}
        >
          <span className={`mt-0.5 ${t.kind === "error" ? "" : "text-lime"}`}>
            <Icon name={t.kind === "success" ? "check" : "info"} className="size-4.5" />
          </span>
          <p className="min-w-0 flex-1">{t.message}</p>
          <button type="button" aria-label="Dismiss" onClick={() => dismissToast(t.id)} className="opacity-70 hover:opacity-100">
            <Icon name="close" className="size-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
