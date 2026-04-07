"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/LoadingSpinner";
import ReminderNotificationManager from "@/components/ReminderNotificationManager";
import SectionCard from "@/components/SectionCard";
import { api, getApiErrorMessage } from "@/lib/api";
import { formatDateTime } from "@/lib/validation";

const initialAppointmentForm = {
  doctorId: "",
  date: "",
  reason: ""
};

const initialReminderForm = {
  medicineName: "",
  dosage: "",
  reminderTime: "",
  frequency: "Once",
  notes: ""
};

function AppointmentsPageContent() {
  const searchParams = useSearchParams();
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [appointmentForm, setAppointmentForm] = useState(initialAppointmentForm);
  const [reminderForm, setReminderForm] = useState(initialReminderForm);
  const [isBooking, setIsBooking] = useState(false);
  const [isSavingReminder, setIsSavingReminder] = useState(false);

  // Loads doctors, appointments, and reminders together for the page.
  const loadPageData = useCallback(async () => {
    try {
      const [doctorsResponse, appointmentsResponse, remindersResponse] = await Promise.all([
        api.get("/doctors"),
        api.get("/appointments"),
        api.get("/reminders")
      ]);

      const doctorList = doctorsResponse.data.doctors || [];
      setDoctors(doctorList);
      setAppointments(appointmentsResponse.data.appointments || []);
      setReminders(remindersResponse.data.reminders || []);

      const queryDoctorId = searchParams.get("doctorId");
      if (queryDoctorId) {
        setAppointmentForm((previous) => ({ ...previous, doctorId: queryDoctorId }));
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }, [searchParams]);

  useEffect(() => {
    loadPageData();
  }, [loadPageData]);

  // Updates the appointment booking form fields.
  const handleAppointmentChange = (event) => {
    const { name, value } = event.target;
    setAppointmentForm((previous) => ({ ...previous, [name]: value }));
  };

  // Updates the reminder form fields.
  const handleReminderChange = (event) => {
    const { name, value } = event.target;
    setReminderForm((previous) => ({ ...previous, [name]: value }));
  };

  // Sends the appointment booking request to the backend.
  const handleAppointmentSubmit = async (event) => {
    event.preventDefault();

    if (!appointmentForm.doctorId || !appointmentForm.date) {
      toast.error("Please select a doctor and appointment date.");
      return;
    }

    try {
      setIsBooking(true);

      await api.post("/appointments", {
        doctorId: appointmentForm.doctorId,
        date: appointmentForm.date,
        reason: appointmentForm.reason
      });

      toast.success("Appointment booked successfully.");
      setAppointmentForm((previous) => ({
        ...previous,
        date: "",
        reason: ""
      }));
      loadPageData();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsBooking(false);
    }
  };

  // Sends a new medicine reminder to the backend.
  const handleReminderSubmit = async (event) => {
    event.preventDefault();

    if (!reminderForm.medicineName || !reminderForm.dosage || !reminderForm.reminderTime) {
      toast.error("Please fill medicine name, dosage, and reminder time.");
      return;
    }

    try {
      setIsSavingReminder(true);
      await api.post("/reminders", reminderForm);
      toast.success("Reminder saved successfully.");
      setReminderForm(initialReminderForm);
      loadPageData();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsSavingReminder(false);
    }
  };

  // Marks a reminder as completed.
  const handleCompleteReminder = async (reminderId) => {
    try {
      await api.put(`/reminders/${reminderId}/complete`);
      toast.success("Reminder marked as completed.");
      loadPageData();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  // Deletes a reminder from the backend.
  const handleDeleteReminder = async (reminderId) => {
    try {
      await api.delete(`/reminders/${reminderId}`);
      toast.success("Reminder deleted successfully.");
      loadPageData();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  // Cancels a booked appointment.
  const handleCancelAppointment = async (appointmentId) => {
    try {
      await api.put(`/appointments/${appointmentId}/cancel`);
      toast.success("Appointment cancelled.");
      loadPageData();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return (
    <div className="space-y-6">
      <ReminderNotificationManager reminders={reminders} />

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard
          title="Book Appointment"
          description="Choose a doctor, select a date, and write a short reason for the visit."
        >
          <form className="space-y-4" onSubmit={handleAppointmentSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-ink">Doctor</label>
              <select
                name="doctorId"
                value={appointmentForm.doctorId}
                onChange={handleAppointmentChange}
              >
                <option value="">Select doctor</option>
                {doctors.map((doctor) => (
                  <option key={doctor._id} value={doctor._id}>
                    {doctor.name} - {doctor.specialization}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-ink">Date and time</label>
              <input
                name="date"
                type="datetime-local"
                value={appointmentForm.date}
                onChange={handleAppointmentChange}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-ink">Reason</label>
              <textarea
                name="reason"
                rows="4"
                placeholder="Example: fever and body ache for two days"
                value={appointmentForm.reason}
                onChange={handleAppointmentChange}
              />
            </div>

            <button type="submit" className="primary-button w-full" disabled={isBooking}>
              {isBooking ? "Booking..." : "Book Appointment"}
            </button>
          </form>
        </SectionCard>

        <SectionCard
          title="Medicine Reminder"
          description="Add reminders and allow browser notifications for demo-friendly alerts."
        >
          <form className="space-y-4" onSubmit={handleReminderSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Medicine name</label>
                <input
                  name="medicineName"
                  type="text"
                  placeholder="Example: Paracetamol"
                  value={reminderForm.medicineName}
                  onChange={handleReminderChange}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Dosage</label>
                <input
                  name="dosage"
                  type="text"
                  placeholder="Example: 1 tablet"
                  value={reminderForm.dosage}
                  onChange={handleReminderChange}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Reminder time</label>
                <input
                  name="reminderTime"
                  type="datetime-local"
                  value={reminderForm.reminderTime}
                  onChange={handleReminderChange}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Frequency</label>
                <select
                  name="frequency"
                  value={reminderForm.frequency}
                  onChange={handleReminderChange}
                >
                  <option value="Once">Once</option>
                  <option value="Daily">Daily</option>
                  <option value="Twice a day">Twice a day</option>
                  <option value="Weekly">Weekly</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-ink">Notes</label>
              <textarea
                name="notes"
                rows="4"
                placeholder="Optional notes for the reminder"
                value={reminderForm.notes}
                onChange={handleReminderChange}
              />
            </div>

            <button
              type="submit"
              className="primary-button w-full"
              disabled={isSavingReminder}
            >
              {isSavingReminder ? "Saving reminder..." : "Save Reminder"}
            </button>
          </form>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard
          title="My Appointments"
          description="Review booked visits and cancel them if needed."
        >
          <div className="space-y-4">
            {appointments.length ? (
              appointments.map((appointment) => (
                <div
                  key={appointment._id}
                  className="rounded-2xl border border-ink/10 bg-white/70 p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg">{appointment.doctorId?.name}</h3>
                      <p className="text-sm">
                        {appointment.doctorId?.specialization} • {appointment.status}
                      </p>
                      <p className="mt-2 text-sm">{appointment.reason || "General consultation"}</p>
                    </div>
                    <div className="space-y-3">
                      <div className="rounded-2xl bg-sand px-3 py-2 text-sm font-medium text-ink">
                        {formatDateTime(appointment.date)}
                      </div>
                      {appointment.status !== "Cancelled" ? (
                        <button
                          type="button"
                          onClick={() => handleCancelAppointment(appointment._id)}
                          className="w-full rounded-2xl bg-danger px-4 py-3 text-sm font-semibold text-white"
                        >
                          Cancel
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="rounded-2xl border border-dashed border-ink/10 p-4 text-sm">
                No appointments have been booked yet.
              </p>
            )}
          </div>
        </SectionCard>

        <SectionCard
          title="My Reminders"
          description="Track active reminders and mark them completed after taking the medicine."
        >
          <div className="space-y-4">
            {reminders.length ? (
              reminders.map((reminder) => (
                <div
                  key={reminder._id}
                  className="rounded-2xl border border-ink/10 bg-white/70 p-4"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg">{reminder.medicineName}</h3>
                      <p className="text-sm">
                        {reminder.dosage} • {reminder.frequency}
                      </p>
                      <p className="mt-2 text-sm">{formatDateTime(reminder.reminderTime)}</p>
                      <p className="mt-2 text-sm">{reminder.notes || "No extra notes added."}</p>
                    </div>
                    <div className="flex min-w-[180px] flex-col gap-3">
                      <div
                        className={`rounded-2xl px-3 py-2 text-center text-xs font-semibold ${
                          reminder.isCompleted
                            ? "bg-accent/10 text-accent"
                            : "bg-warning/10 text-warning"
                        }`}
                      >
                        {reminder.isCompleted ? "Completed" : "Pending"}
                      </div>
                      {!reminder.isCompleted ? (
                        <button
                          type="button"
                          onClick={() => handleCompleteReminder(reminder._id)}
                          className="secondary-button w-full"
                        >
                          Mark completed
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => handleDeleteReminder(reminder._id)}
                        className="w-full rounded-2xl bg-danger px-4 py-3 text-sm font-semibold text-white"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="rounded-2xl border border-dashed border-ink/10 p-4 text-sm">
                No reminders saved yet.
              </p>
            )}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

export default function AppointmentsPage() {
  return (
    <Suspense fallback={<LoadingSpinner label="Loading appointments..." />}>
      <AppointmentsPageContent />
    </Suspense>
  );
}
