import { PageBanner } from "./ui";
import { useSite } from "@/lib/site-store";

export function LegalPage({ title, sections }: { title: string; sections: { h: string; p: string }[] }) {
  const { company } = useSite();
  return (
    <>
      <PageBanner
        eyebrow={company.name}
        title={title}
        text="Demo placeholder text for this demonstration website. Replace with reviewed wording before launch."
        image="/images/training.jpg"
        alt="Athlete training in a performance centre"
      />
      <section className="container-x max-w-3xl py-20">
        <div className="space-y-10">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-3xl text-navy">{s.h}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
