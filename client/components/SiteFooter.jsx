import Link from "next/link";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/dashboard", label: "Dashboard" },
      { href: "/doctors", label: "Doctors" }
    ]
  },
  {
    title: "Access",
    links: [
      { href: "/login", label: "Login" },
      { href: "/register", label: "Register" },
      { href: "/dashboard", label: "Dashboard" }
    ]
  },
  {
    title: "Core Modules",
    links: [
      { href: "/prediction", label: "Prediction" },
      { href: "/chatbot", label: "Chatbot" },
      { href: "/appointments", label: "Appointments" }
    ]
  }
];

export default function SiteFooter() {
  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-ink text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr] lg:px-8">
        <div className="space-y-4">
          <p className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-sand">
            AI Smart Healthcare Assistant
          </p>
          <h2 className="max-w-md text-3xl text-white">
            A clean demo-ready healthcare platform for prediction, support, and scheduling.
          </h2>
          <p className="max-w-md text-sm leading-7 text-white/70">
            Built for a practical college project workflow with authentication, doctor discovery, appointments, reminders, and a health chatbot.
          </p>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="text-lg text-white">{group.title}</h3>
            <div className="mt-4 flex flex-col gap-3">
              {group.links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-sm text-white/60 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>AI Smart Healthcare Assistant © 2026</p>
          <p>Designed for responsive demos and beginner-friendly full-stack learning.</p>
        </div>
      </div>
    </footer>
  );
}
