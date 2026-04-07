import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Bot,
  CalendarCheck2,
  HeartPulse,
  ShieldCheck,
  Stethoscope
} from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const featureCards = [
  {
    icon: HeartPulse,
    title: "Disease Prediction",
    description: "Select symptoms and get a rule-based disease suggestion with precautions and doctor type."
  },
  {
    icon: Bot,
    title: "Health Chatbot",
    description: "Ask basic health questions and get quick guidance through a simple rule-based assistant."
  },
  {
    icon: Stethoscope,
    title: "Doctor Discovery",
    description: "Browse seeded demo doctors, filter by specialization, and move into booking quickly."
  },
  {
    icon: CalendarCheck2,
    title: "Appointments",
    description: "Book visits, review your schedule, and manage cancellations from one place."
  },
  {
    icon: BellRing,
    title: "Medicine Reminders",
    description: "Save reminder times and use browser notifications to support your daily routine."
  },
  {
    icon: ShieldCheck,
    title: "Protected Access",
    description: "Use JWT authentication to keep patient actions and private dashboard data secured."
  }
];

const moduleCards = [
  {
    title: "Prediction page",
    description: "Useful for quick symptom testing during a live project demo.",
    href: "/prediction"
  },
  {
    title: "Chat support",
    description: "A simple conversational helper for common healthcare questions.",
    href: "/chatbot"
  },
  {
    title: "Doctor directory",
    description: "Responsive doctor cards with specialization filters and booking entry points.",
    href: "/doctors"
  },
  {
    title: "Appointments and reminders",
    description: "Handles scheduling plus medicine reminders in a single workflow.",
    href: "/appointments"
  }
];

export default function HomePage() {
  return (
    <PublicLayout>
      <section id="home" className="px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex rounded-full border border-accent/15 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              Smart healthcare web application
            </div>

            <div className="space-y-5">
              <h1 className="max-w-3xl text-5xl leading-tight sm:text-6xl">
                Healthcare guidance, doctor booking, and reminders in one responsive platform.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
                AI Smart Healthcare Assistant is a full-stack demo app that helps users predict likely health concerns, chat with a healthcare bot, find doctors, manage appointments, and stay on time with medicine reminders.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className="primary-button gap-2">
                Start now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/login" className="secondary-button">
                Login to account
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="surface-card p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                  Prediction
                </p>
                <p className="mt-3 text-3xl font-heading text-ink">Rule-Based</p>
                <p className="mt-2 text-sm">Fast symptom-to-disease demo logic with precautions.</p>
              </div>
              <div className="surface-card p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                  Doctors
                </p>
                <p className="mt-3 text-3xl font-heading text-ink">Responsive</p>
                <p className="mt-2 text-sm">Clean doctor listing with specialization filters.</p>
              </div>
              <div className="surface-card p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                  Reminders
                </p>
                <p className="mt-3 text-3xl font-heading text-ink">Browser Alerts</p>
                <p className="mt-2 text-sm">Medicine reminders backed by Notification API support.</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="surface-card bg-hero-mesh p-6 sm:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Unified experience
              </p>
              <h2 className="mt-3 text-3xl">
                Built to feel calm, modern, and easy to navigate on desktop and mobile.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7">
                Public pages guide new users in, while the protected dashboard handles appointments, reminders, chatbot support, and doctor discovery in a structured flow.
              </p>
            </div>

            <div className="surface-card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Quick access
              </p>
              <div className="mt-4 space-y-3">
                <div className="rounded-2xl bg-base px-4 py-3 text-sm text-ink">
                  Symptom prediction with recommended doctor type
                </div>
                <div className="rounded-2xl bg-base px-4 py-3 text-sm text-ink">
                  Doctor cards with availability and fee info
                </div>
                <div className="rounded-2xl bg-base px-4 py-3 text-sm text-ink">
                  Appointment booking and reminder management
                </div>
              </div>
            </div>

            <div className="surface-card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Demo-ready
              </p>
              <p className="mt-4 text-4xl font-heading text-ink">Full Stack</p>
              <p className="mt-3 text-sm leading-7">
                Next.js frontend, Express backend, MongoDB models, JWT auth, and a clean responsive UI designed for presentations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              Features
            </p>
            <h2 className="text-4xl">Everything needed for a smart healthcare mini project demo.</h2>
            <p className="text-sm leading-7">
              The layout is responsive, the navigation is clear, and each module is built to connect cleanly with the backend API.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featureCards.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="surface-card p-6">
                  <div className="inline-flex rounded-2xl bg-accent/10 p-3 text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="modules" className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              Modules
            </p>
            <h2 className="text-4xl">Explore the main sections of the application.</h2>
            <p className="text-sm leading-7">
              Each module is designed as a practical web app feature rather than a static page, so the navigation feels connected and real.
            </p>
            <Link href="/dashboard" className="primary-button mt-2">
              Open dashboard
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {moduleCards.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="surface-card group p-6 transition hover:-translate-y-1"
              >
                <h3 className="text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-7">{item.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Visit module
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="access" className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="surface-card bg-hero-mesh p-8 sm:p-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                  Ready to use
                </p>
                <h2 className="mt-3 text-4xl">
                  Register, login, and walk through the full healthcare workflow.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7">
                  The app includes a responsive public site, authentication pages, and a protected dashboard with navigation for every core feature.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <Link href="/register" className="primary-button">
                  Create account
                </Link>
                <Link href="/login" className="secondary-button">
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
