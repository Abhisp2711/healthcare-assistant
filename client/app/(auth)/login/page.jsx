"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import AuthShell from "@/components/AuthShell";
import LoadingSpinner from "@/components/LoadingSpinner";
import { api, getApiErrorMessage } from "@/lib/api";
import { setStoredAuth } from "@/lib/auth";
import { validateLoginForm } from "@/lib/validation";

function LoginPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Updates the controlled login form fields.
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  // Submits the login form and stores the returned auth data.
  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateLoginForm(formData);

    if (validationError) {
      toast.error(validationError);
      return;
    }

    try {
      setIsSubmitting(true);
      const { data } = await api.post("/auth/login", formData);

      setStoredAuth({
        token: data.token,
        user: data.user
      });

      toast.success("Login successful.");
      router.replace(searchParams.get("next") || "/dashboard");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Login to continue"
      subtitle="Access your personal healthcare dashboard with prediction, appointments, reminders, and chatbot support."
      alternateText="New to the project?"
      alternateHref="/register"
      alternateLabel="Create an account"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium text-ink">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="primary-button w-full" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>

      <div className="rounded-2xl border border-dashed border-accent/20 bg-accent/5 p-4 text-sm">
        <p className="font-medium text-ink">Demo tip</p>
        <p className="mt-1">
          Register once, then use the same account for the full dashboard experience.
        </p>
        <Link href="/register" className="mt-3 inline-flex font-semibold text-accent">
          Go to registration
        </Link>
      </div>
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoadingSpinner label="Loading login..." fullscreen />}>
      <LoginPageContent />
    </Suspense>
  );
}
