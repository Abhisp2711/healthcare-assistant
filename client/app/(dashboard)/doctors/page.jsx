"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import DoctorCard from "@/components/DoctorCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import SectionCard from "@/components/SectionCard";
import { api, getApiErrorMessage } from "@/lib/api";

const specializations = [
  "General Physician",
  "Cardiologist",
  "Dermatologist",
  "Neurologist",
  "Gastroenterologist",
  "Pulmonologist"
];

function DoctorsPageContent() {
  const searchParams = useSearchParams();
  const initialFilter = searchParams.get("specialization") || "";
  const [filter, setFilter] = useState(initialFilter);
  const [doctors, setDoctors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Loads doctors from the backend and optionally filters by specialization.
  const loadDoctors = async (specialization = "") => {
    try {
      setIsLoading(true);
      const { data } = await api.get("/doctors", {
        params: specialization ? { specialization } : {}
      });

      setDoctors(data.doctors || []);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDoctors(initialFilter);
  }, [initialFilter]);

  return (
    <div className="space-y-6">
      <SectionCard
        title="Doctor Listing"
        description="Explore all doctors or filter the list by specialization."
      >
        <form
          className="grid gap-4 lg:grid-cols-[1fr_auto]"
          onSubmit={(event) => {
            event.preventDefault();
            loadDoctors(filter);
          }}
        >
          <input
            type="text"
            placeholder="Filter by specialization"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          />
          <button type="submit" className="primary-button">
            Search doctors
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setFilter("");
              loadDoctors("");
            }}
            className="rounded-full border border-ink/10 bg-white/80 px-4 py-2 text-sm font-medium hover:bg-accent/10"
          >
            All
          </button>
          {specializations.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setFilter(item);
                loadDoctors(item);
              }}
              className="rounded-full border border-ink/10 bg-white/80 px-4 py-2 text-sm font-medium hover:bg-accent/10"
            >
              {item}
            </button>
          ))}
        </div>
      </SectionCard>

      {isLoading ? (
        <LoadingSpinner label="Loading doctors..." />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {doctors.length ? (
            doctors.map((doctor) => <DoctorCard key={doctor._id} doctor={doctor} />)
          ) : (
            <p className="surface-card col-span-full p-6 text-sm">
              No doctors found for the selected specialization.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default function DoctorsPage() {
  return (
    <Suspense fallback={<LoadingSpinner label="Loading doctors..." />}>
      <DoctorsPageContent />
    </Suspense>
  );
}
