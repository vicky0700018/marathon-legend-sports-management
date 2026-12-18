import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import { CompanyFacts } from "@/components/sections";
import { PageBanner, Reveal, SectionHeading, btnDark, btnLime, useSeo } from "@/components/ui";
import { DEFAULTS, addEnquiry, telLink, updateSite, useSite } from "@/lib/site-store";
import { toast } from "@/lib/toast";

const seo = DEFAULTS.settings.seo.contact;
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

type Search = { subject?: string };

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const subject = s["subject"];
    return typeof subject === "string" && subject ? { subject: subject.slice(0, 120) } : {};
  },
  head,
  component: Contact,
});

const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };
type Form = typeof EMPTY;

/** Returns a message per field that needs fixing; empty when the form is fine. */
export function validateEnquiry(f: Form): Partial<Record<keyof Form, string>> {
  const e: Partial<Record<keyof Form, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.phone.trim() && f.phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid phone number.";
  if (f.subject.trim().length < 3) e.subject = "Please add a subject.";
  if (f.message.trim().length < 10) e.message = "Please write a short message (at least 10 characters).";
  return e;
}

function Contact() {
  useSeo("contact");
  const { contact } = useSite();
  const { subject = "" } = Route.useSearch();
  const [form, setForm] = useState<Form>({ ...EMPTY, subject });
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const found = validateEnquiry(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      toast.error("Please check the highlighted fields.");
      return;
    }
    const ok = updateSite((d) =>
      addEnquiry(d, {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      }),
    );
    if (!ok) {
      toast.error("Your enquiry could not be saved in this browser. Please try again.");
      return;
    }
    setForm(EMPTY);
    setSent(true);
    toast.success("Thank you. Your enquiry has been recorded.");
  };

  const input =
    "mt-2 w-full rounded-xl border border-input bg-card px-4 py-3 text-sm text-navy placeholder:text-muted-foreground/70 transition-colors focus:border-navy focus:outline-hidden focus:ring-3 focus:ring-lime/50 aria-[invalid=true]:border-destructive";
  const label = "text-xs font-bold uppercase tracking-widest text-navy";

  const field = (k: keyof Form, text: string, type: string, required: boolean, auto: string) => (
    <div>
      <label htmlFor={`f-${k}`} className={label}>
        {text} {required ? <span className="text-destructive">*</span> : <span className="font-medium normal-case tracking-normal text-muted-foreground">(optional)</span>}
      </label>
      <input
        id={`f-${k}`}
        type={type}
        value={form[k]}
        autoComplete={auto}
        onChange={(e) => set(k, e.target.value)}
        aria-invalid={errors[k] ? true : undefined}
        aria-describedby={errors[k] ? `e-${k}` : undefined}
        maxLength={160}
        className={input}
      />
      {errors[k] ? (
        <p id={`e-${k}`} className="mt-1.5 text-xs font-semibold text-destructive">
          {errors[k]}
        </p>
      ) : null}
    </div>
  );

  const tel = telLink(contact.phone);
  const mapQuery = encodeURIComponent("Bavdhan, Pune, Maharashtra 411021");

  return (
    <>
      <PageBanner
        eyebrow="Contact us"
        title="Let's talk sport"
        text="Send us an enquiry about an event, a facility or a programme and we will get back to you."
        image="/images/courts-aerial.jpg"
        alt="Aerial view of a sports complex with courts and a track"
      />

      <section className="container-x grid gap-12 py-24 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <SectionHeading eyebrow="Get in touch" title="Registered office" />
          <Reveal delay={100}>
            <ul className="mt-8 space-y-4">
              <li className="flex gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-lime">
                  <Icon name="pin" />
                </span>
                <div className="min-w-0">
                  <p className={label}>Address</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{contact.address}</p>
                </div>
              </li>
              <li className="flex gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-lime">
                  <Icon name="phone" />
                </span>
                <div className="min-w-0">
                  <p className={label}>Phone</p>
                  {tel ? (
                    <a href={tel} className="mt-1 block text-sm font-semibold text-navy hover:text-lime-deep">
                      {contact.phone}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-muted-foreground">Not Provided</p>
                  )}
                </div>
              </li>
              <li className="flex gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-lime">
                  <Icon name="mail" />
                </span>
                <div className="min-w-0">
                  <p className={label}>Email</p>
                  {contact.email ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1 block break-all text-sm font-semibold text-navy hover:text-lime-deep"
                    >
                      {contact.email}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-muted-foreground">Not Provided</p>
                  )}
                </div>
              </li>
            </ul>
            <div className="mt-6 rounded-2xl bg-navy p-6">
              <p className="eyebrow text-lime">Company details</p>
              <div className="mt-2">
                <CompanyFacts dark />
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="rounded-3xl border border-border bg-card p-6 shadow-lift sm:p-10">
            <h2 className="text-4xl text-navy">Send an enquiry</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              This is a demonstration form. Enquiries are saved in this browser and shown in the admin panel;
              no email is sent.
            </p>
            {sent ? (
              <div className="mt-8 rounded-2xl bg-lime/20 p-6 animate-pop">
                <p className="flex items-center gap-3 font-display text-2xl font-bold uppercase text-navy">
                  <span className="grid size-9 place-items-center rounded-full bg-lime">
                    <Icon name="check" />
                  </span>
                  Enquiry recorded
                </p>
                <p className="mt-3 text-sm text-navy/80">
                  Thank you for getting in touch. Your message has been recorded.
                </p>
                <button type="button" onClick={() => setSent(false)} className={`${btnDark} mt-5`}>
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
                {field("name", "Name", "text", true, "name")}
                {field("email", "Email", "email", true, "email")}
                {field("phone", "Phone", "tel", false, "tel")}
                {field("subject", "Subject", "text", true, "off")}
                <div className="sm:col-span-2">
                  <label htmlFor="f-message" className={label}>
                    Message <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    id="f-message"
                    rows={6}
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? "e-message" : undefined}
                    maxLength={2000}
                    className={input}
                  />
                  {errors.message ? (
                    <p id="e-message" className="mt-1.5 text-xs font-semibold text-destructive">
                      {errors.message}
                    </p>
                  ) : null}
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className={btnLime}>
                    Send Enquiry
                    <Icon name="arrow" className="size-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </section>

      <section className="bg-navy">
        <div className="container-x grid items-center gap-10 py-20 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading
              dark
              eyebrow="Location"
              title="Bavdhan, Pune"
              text="Our registered office is near LMD Chowk in Bavdhan, in the western part of Pune, Maharashtra."
            />
            <Reveal delay={120}>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noreferrer noopener"
                className={`${btnLime} mt-8`}
              >
                Open in Maps
                <Icon name="external" className="size-4" />
              </a>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <div className="overflow-hidden rounded-3xl border border-paper/10 shadow-lift">
              <iframe
                title="Map of Bavdhan, Pune"
                src="https://www.openstreetmap.org/export/embed.html?bbox=73.7600%2C18.5020%2C73.8000%2C18.5300&layer=mapnik"
                loading="lazy"
                className="h-80 w-full sm:h-[26rem]"
              />
            </div>
            <p className="mt-3 text-xs text-steel">Map shows the Bavdhan locality. © OpenStreetMap contributors.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
