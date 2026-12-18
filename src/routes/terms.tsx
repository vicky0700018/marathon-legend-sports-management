import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";

const title = "Terms of Use | Marathon Legend 369 Management LLP";
const description = "Demo terms of use placeholder for the Marathon Legend 369 Management LLP demonstration website.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <LegalPage
      title="Terms of Use"
      sections={[
        { h: "Demo notice", p: "This is a demonstration website. The text on this page is placeholder content and is not a legal document." },
        { h: "Content", p: "Events, activities and photographs shown on this website are samples for illustration. They do not describe completed projects, clients or results." },
        { h: "Changes", p: "The final terms of use will be published here once the website moves beyond the demonstration stage." },
      ]}
    />
  ),
});
