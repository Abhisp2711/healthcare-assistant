"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  BellRing,
  CalendarClock,
  ChevronRight,
  HeartPulse,
  Stethoscope
} from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";
import ReminderNotificationManager from "@/components/ReminderNotificationManager";
import SectionCard from "@/components/SectionCard";
import StatCard from "@/components/StatCard";
import { api, getApiErrorMessage } from "@/lib/api";
import { formatDateTime } from "@/lib/validation";

export default function DashboardPage() {
  const [profile, setProfile] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Loads the dashboard summary data from the backend.
  const loadDashboardData = async () => {
    try {
      setIsLoading(true);

      const [profileResponse, doctorsResponse, appointmentsResponse, remindersResponse] =
        await Promise.all([
          api.get("/auth/profile"),
          api.get("/doctors"),
          api.get("/appointments"),
          api.get("/reminders")
        ]);

      setProfile(profileResponse.data.user);
      setDoctors(doctorsResponse.data.doctors || []);
      setAppointments(appointmentsResponse.data.appointments || []);
      setReminders(remindersResponse.data.reminders || []);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  if (isLoading) {
    return <LoadingSpinner label="Loading your dashboard..." />;
  }

  const activeReminders = reminders.filter((item) => !item.isCompleted);
  const upcomingAppointments = appointments.filter((item) => item.status !== "Cancelled").slice(0, 3);
  const featuredDoctors = doctors.slice(0, 3);

  return (
    <div className="space-y-6">
      <ReminderNotificationManager reminders={activeReminders} />

      <section className="surface-card overflow-hidden bg-hero-mesh p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              Patient overview
            </p>
            <h2 className="text-4xl leading-tight">
              {profile?.name ? `Hello, ${profile.name}.` : "Hello."} Let&apos;s keep your health routine moving.
            </h2>
            <p className="max-w-2xl text-sm leading-7">
              Explore disease prediction, find a specialist, manage appointments, and stay on track with medicine reminders.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Link href="/prediction" className="primary-button gap-2">
              Start Prediction
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link href="/appointments" className="secondary-button gap-2">
              Book Visit
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={HeartPulse}
          label="Patient Profile"
          value={profile?.age ? `${profile.age} yrs` : "Ready"}
          helper={profile?.email || "Profile connected successfully"}
        />
        <StatCard
          icon={Stethoscope}
          label="Doctors Available"
          value={doctors.length}
          helper="Demo doctors are seeded automatically"
        />
        <StatCard
          icon={CalendarClock}
          label="Appointments"
          value={appointments.length}
          helper="Track all your scheduled visits"
        />
        <StatCard
          icon={BellRing}
          label="Active Reminders"
          value={activeReminders.length}
          helper="Browser notifications supported"
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard
          title="Upcoming Appointments"
          description="Your next booked consultations are shown here."
          action={
            <Link href="/appointments" className="text-sm font-semibold text-accent">
              Manage appointments
            </Link>
          }
        >
          <div className="space-y-4">
            {upcomingAppointments.length ? (
              upcomingAppointments.map((appointment) => (
                <div
                  key={appointment._id}
                  className="rounded-2xl border border-ink/10 bg-white/70 p-4"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-lg">
                        {appointment.doctorId?.name || "Doctor details pending"}
                      </h3>
                      <p className="text-sm">
                        {appointment.doctorId?.specialization || "Specialist"} • {appointment.status}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-sand px-3 py-2 text-sm font-medium text-ink">
                      {formatDateTime(appointment.date)}
                    </div>
                  </div>
                  <p className="mt-3 text-sm">{appointment.reason || "General consultation"}</p>
                </div>
              ))
            ) : (
              <p className="rounded-2xl border border-dashed border-ink/10 p-4 text-sm">
                No appointments booked yet. Use the Appointment page to schedule one.
              </p>
            )}
          </div>
        </SectionCard>

        <SectionCard
          title="Medicine Reminders"
          description="Stay on top of your next scheduled doses."
          action={
            <Link href="/appointments" className="text-sm font-semibold text-accent">
              Add reminder
            </Link>
          }
        >
          <div className="space-y-4">
            {activeReminders.length ? (
              activeReminders.slice(0, 4).map((reminder) => (
                <div
                  key={reminder._id}
                  className="rounded-2xl border border-ink/10 bg-white/70 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg">{reminder.medicineName}</h3>
                      <p className="text-sm">
                        {reminder.dosage} • {reminder.frequency}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-accent/10 px-3 py-2 text-xs font-semibold text-accent">
                      Due
                    </div>
                  </div>
                  <p className="mt-3 text-sm">{formatDateTime(reminder.reminderTime)}</p>
                </div>
              ))
            ) : (
              <p className="rounded-2xl border border-dashed border-ink/10 p-4 text-sm">
                No reminders added yet. Create one from the Appointment page.
              </p>
            )}
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title="Featured Doctors"
        description="Recommended specialists available in the demo database."
        action={
          <Link href="/doctors" className="text-sm font-semibold text-accent">
            View all doctors
          </Link>
        }
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {featuredDoctors.map((doctor) => (
            <div key={doctor._id} className="rounded-3xl border border-ink/10 bg-white/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                {doctor.specialization}
              </p>
              <h3 className="mt-3 text-2xl">{doctor.name}</h3>
              <p className="mt-2 text-sm">
                {doctor.experience} years experience • {doctor.availability}
              </p>
              <p className="mt-4 text-sm">{doctor.about}</p>
              <Link href={`/appointments?doctorId=${doctor._id}`} className="mt-5 inline-flex font-semibold text-accent">
                Book this doctor
              </Link>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
