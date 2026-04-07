"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import AuthShell from "@/components/AuthShell";
import { api, getApiErrorMessage } from "@/lib/api";
import { setStoredAuth } from "@/lib/auth";
import { validateRegisterForm } from "@/lib/validation";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    otp: ""
  });
  const [registrationStep, setRegistrationStep] = useState("details");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Updates the controlled register form fields.
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  // Sends the registration details to the backend and asks for OTP verification.
  const handleSendOtp = async (event) => {
    event.preventDefault();

    const validationError = validateRegisterForm(formData);

    if (validationError) {
      toast.error(validationError);
      return;
    }

    try {
      setIsSubmitting(true);
      const { data } = await api.post("/auth/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      toast.success(data.message || "OTP sent successfully.");
      setRegistrationStep("verify");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Verifies the OTP and logs the user in after account creation.
  const handleVerifyOtp = async (event) => {
    event.preventDefault();

    if (!formData.otp.trim()) {
      toast.error("Please enter the OTP sent to your email.");
      return;
    }

    try {
      setIsSubmitting(true);

      const { data } = await api.post("/auth/verify-otp", {
        email: formData.email,
        otp: formData.otp
      });

      setStoredAuth({
        token: data.token,
        user: data.user
      });

      toast.success("Email verified successfully.");
      router.replace("/dashboard");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Complete a two-step registration flow with email OTP verification before your account is created."
      alternateText="Already registered?"
      alternateHref="/login"
      alternateLabel="Login here"
    >
      {registrationStep === "details" ? (
        <form className="space-y-4" onSubmit={handleSendOtp}>
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-ink">
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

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

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-ink">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Minimum 6 characters"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="text-sm font-medium text-ink">
                Confirm password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Re-enter password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="primary-button w-full" disabled={isSubmitting}>
            {isSubmitting ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>
      ) : (
        <form className="space-y-4" onSubmit={handleVerifyOtp}>
          <div className="rounded-2xl border border-dashed border-accent/20 bg-accent/5 p-4 text-sm">
            <p className="font-medium text-ink">OTP sent to {formData.email}</p>
            <p className="mt-1">
              Enter the 6-digit OTP from your email to create your account.
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="otp" className="text-sm font-medium text-ink">
              OTP
            </label>
            <input
              id="otp"
              name="otp"
              type="text"
              maxLength="6"
              placeholder="Enter 6-digit OTP"
              value={formData.otp}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="primary-button w-full" disabled={isSubmitting}>
            {isSubmitting ? "Verifying OTP..." : "Verify OTP"}
          </button>

          <button
            type="button"
            onClick={() => setRegistrationStep("details")}
            className="secondary-button w-full"
          >
            Edit registration details
          </button>
        </form>
      )}
    </AuthShell>
  );
}
