import Link from "next/link";
import { HeartPulse, ShieldCheck, Stethoscope } from "lucide-react";

const highlights = [
  {
    icon: HeartPulse,
    title: "Smart symptom support",
    description: "Use rule-based disease prediction to get quick guidance before a consultation."
  },
  {
    icon: Stethoscope,
    title: "Doctor discovery",
    description: "Filter specialists, review availability, and book appointments from one dashboard."
  },
  {
    icon: ShieldCheck,
    title: "Daily health routine",
    description: "Stay on track with medicine reminders and browser notifications."
  }
];

export default function AuthShell({
  title,
  subtitle,
  alternateText,
  alternateHref,
  alternateLabel,
  children
}) {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[32px] border border-white/70 bg-white/60 shadow-soft backdrop-blur lg:min-h-[720px] lg:grid-cols-[1.15fr_0.85fr]">
        <section className="relative overflow-hidden bg-hero-mesh p-8 sm:p-10 lg:p-12">
          <div className="relative z-10 flex h-full flex-col justify-between gap-10">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/10 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                AI Smart Healthcare Assistant
              </div>
              <div className="space-y-4">
                <h1 className="max-w-xl text-4xl leading-tight sm:text-5xl">
                  Healthcare support that feels organized, calm, and ready for demo day.
                </h1>
                <p className="max-w-lg text-base leading-7 text-muted">
                  Sign in to manage symptoms, doctors, appointments, chatbot support, and reminders from a single space.
                </p>
              </div>
            </div>

            <div className="grid gap-4">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="surface-card flex items-start gap-4 p-5"
                  >
                    <div className="rounded-2xl bg-accent/10 p-3 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-lg">{item.title}</h2>
                      <p className="mt-1 text-sm leading-6">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center bg-white/70 p-8 sm:p-10 lg:p-12">
          <div className="w-full max-w-md space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl">{title}</h2>
              <p className="text-sm leading-6">{subtitle}</p>
            </div>

            {children}

            <p className="text-sm text-muted">
              {alternateText}{" "}
              <Link href={alternateHref} className="font-semibold text-accent hover:text-accentDark">
                {alternateLabel}
              </Link>
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}
