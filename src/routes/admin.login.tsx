import { createFileRoute, Link } from "@tanstack/react-router";

const title = "Admin Login | Marathon Legend 369 Management LLP";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: "Demo admin area for the Marathon Legend 369 website." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminLogin,
});

// Placeholder: the admin sign-in form and dashboard are not built yet.
function AdminLogin() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-navy px-4 lane-texture">
      <div className="w-full max-w-md rounded-3xl border border-paper/10 bg-charcoal p-8 text-center">
        <p className="eyebrow text-lime">Admin panel</p>
        <h1 className="mt-4 text-4xl text-paper">Not available yet</h1>
        <p className="mt-4 text-sm leading-relaxed text-steel">
          The admin login and dashboard for this demo website have not been built yet.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-lime px-6 py-3 text-sm font-bold uppercase tracking-wider text-navy transition hover:brightness-105"
        >
          Back to website
        </Link>
      </div>
    </div>
  );
}
