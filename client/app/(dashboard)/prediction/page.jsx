"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Sparkles, X } from "lucide-react";
import SectionCard from "@/components/SectionCard";
import { api, getApiErrorMessage } from "@/lib/api";

const commonSymptoms = [
  "fever",
  "cough",
  "cold",
  "headache",
  "body ache",
  "sore throat",
  "rash",
  "itching",
  "stomach pain",
  "acidity",
  "shortness of breath",
  "frequent urination"
];

export default function PredictionPage() {
  const [symptoms, setSymptoms] = useState([]);
  const [customSymptom, setCustomSymptom] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Adds or removes a symptom from the current symptom list.
  const toggleSymptom = (symptom) => {
    setSymptoms((previous) =>
      previous.includes(symptom)
        ? previous.filter((item) => item !== symptom)
        : [...previous, symptom]
    );
  };

  // Adds a custom symptom entered by the user.
  const addCustomSymptom = () => {
    const normalizedSymptom = customSymptom.trim().toLowerCase();

    if (!normalizedSymptom) {
      return;
    }

    if (!symptoms.includes(normalizedSymptom)) {
      setSymptoms((previous) => [...previous, normalizedSymptom]);
    }

    setCustomSymptom("");
  };

  // Sends the selected symptoms to the prediction API.
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!symptoms.length) {
      toast.error("Please select or add at least one symptom.");
      return;
    }

    try {
      setIsSubmitting(true);
      const { data } = await api.post("/predictions", { symptoms });
      setPrediction(data.prediction);
      toast.success("Prediction generated successfully.");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Disease Prediction"
        description="Select common symptoms or add your own to get a rule-based prediction."
      >
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="flex flex-wrap gap-3">
            {commonSymptoms.map((symptom) => {
              const isSelected = symptoms.includes(symptom);

              return (
                <button
                  key={symptom}
                  type="button"
                  onClick={() => toggleSymptom(symptom)}
                  className={`rounded-full px-4 py-2 text-sm font-medium ${
                    isSelected
                      ? "bg-accent text-white"
                      : "border border-ink/10 bg-white/80 text-ink hover:bg-accent/10"
                  }`}
                >
                  {symptom}
                </button>
              );
            })}
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <input
              type="text"
              placeholder="Add a custom symptom"
              value={customSymptom}
              onChange={(event) => setCustomSymptom(event.target.value)}
            />
            <button type="button" onClick={addCustomSymptom} className="secondary-button">
              Add symptom
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            {symptoms.map((symptom) => (
              <span
                key={symptom}
                className="inline-flex items-center gap-2 rounded-full bg-sand px-4 py-2 text-sm font-medium text-ink"
              >
                {symptom}
                <button type="button" onClick={() => toggleSymptom(symptom)} aria-label={`Remove ${symptom}`}>
                  <X className="h-4 w-4" />
                </button>
              </span>
            ))}
          </div>

          <button type="submit" className="primary-button gap-2" disabled={isSubmitting}>
            <Sparkles className="h-4 w-4" />
            {isSubmitting ? "Predicting..." : "Predict Disease"}
          </button>
        </form>
      </SectionCard>

      {prediction ? (
        <SectionCard
          title={prediction.disease}
          description="This is a rule-based educational suggestion and should not replace professional diagnosis."
          action={
            <Link
              href={`/doctors?specialization=${encodeURIComponent(prediction.doctorType)}`}
              className="primary-button"
            >
              Find {prediction.doctorType}
            </Link>
          }
        >
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-3xl bg-accent/10 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                Recommended doctor
              </p>
              <h3 className="mt-3 text-3xl">{prediction.doctorType}</h3>
              <p className="mt-3 text-sm">
                Matched symptoms: {prediction.matchedSymptoms?.join(", ") || "General symptoms"}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                Precautions
              </p>
              <div className="mt-4 grid gap-3">
                {prediction.precautions?.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-ink/10 bg-white/70 p-4 text-sm"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      ) : null}
    </div>
  );
}
