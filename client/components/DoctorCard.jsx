import Link from "next/link";
import { BriefcaseMedical, Clock3, Hospital, IndianRupee } from "lucide-react";

export default function DoctorCard({ doctor }) {
  return (
    <div className="surface-card flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            {doctor.specialization}
          </p>
          <h3 className="mt-2 text-2xl">{doctor.name}</h3>
        </div>
        <div className="rounded-2xl bg-sand px-3 py-2 text-xs font-semibold text-ink">
          {doctor.experience} yrs
        </div>
      </div>

      <div className="mt-5 space-y-3 text-sm text-muted">
        <div className="flex items-center gap-3">
          <Hospital className="h-4 w-4 text-accent" />
          <span>{doctor.hospital || "Hospital details available on request"}</span>
        </div>
        <div className="flex items-center gap-3">
          <Clock3 className="h-4 w-4 text-accent" />
          <span>{doctor.availability}</span>
        </div>
        <div className="flex items-center gap-3">
          <IndianRupee className="h-4 w-4 text-accent" />
          <span>Consultation fee: Rs. {doctor.consultationFee}</span>
        </div>
        <div className="flex items-start gap-3">
          <BriefcaseMedical className="mt-0.5 h-4 w-4 text-accent" />
          <span>{doctor.about}</span>
        </div>
      </div>

      <div className="mt-6">
        <Link href={`/appointments?doctorId=${doctor._id}`} className="primary-button w-full">
          Book Appointment
        </Link>
      </div>
    </div>
  );
}
