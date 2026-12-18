import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";

const title = "Privacy Policy | Marathon Legend 369 Management LLP";
const description = "Demo privacy policy placeholder for the Marathon Legend 369 Management LLP demonstration website.";

export const Route = createFileRoute("/privacy-policy")({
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
      title="Privacy Policy"
      sections={[
        { h: "Demo notice", p: "This is a demonstration website. The text on this page is placeholder content and is not a legal document." },
        { h: "Information you submit", p: "Enquiries sent through the contact form on this demo are stored only in your own browser so that they can be shown in the demo admin panel. They are not sent to a server." },
        { h: "Changes", p: "The final privacy policy will be published here once the website moves beyond the demonstration stage." },
      ]}
    />
  ),
});
