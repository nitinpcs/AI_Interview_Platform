"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function OtpVerificationForm() {
  const { verifyOtp, resendOtp } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const emailParam = searchParams.get("email");
    if (emailParam) {
      setEmail(emailParam);
    } else {
      router.push("/register");
    }
  }, [searchParams, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      await verifyOtp(email, otp);
      setMessage("Verification successful! Redirecting to secure login interface...");
      setTimeout(() => {
        router.push("/login");
      }, 2500);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to verify. Please double check the OTP code.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError(null);
    setMessage(null);
    setResending(true);

    try {
      await resendOtp(email, "REGISTER");
      setMessage("A fresh verification code has been dispatched to your email address.");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to dispatch a fresh verification code.");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="w-full max-w-md glass-panel rounded-xl p-8 relative z-10 bordeaux-glow">
      <div className="text-center mb-8">
        <h1 className="font-display-lg text-4xl mb-2 text-on-surface tracking-tight font-semibold">Verify Link</h1>
        <p className="font-label-sm text-xs text-primary uppercase tracking-widest">Candidate Validation Portal</p>
        <p className="text-xs text-on-surface-variant mt-4">
          Verification matrix transmitted to: <span className="text-primary font-bold">{email}</span>
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-lg bg-error-container/10 border border-error/20 text-error text-xs flex items-center gap-3">
          <span className="material-symbols-outlined text-sm">warning</span>
          <span>{error}</span>
        </div>
      )}

      {message && (
        <div className="mb-6 p-4 rounded-lg bg-primary-container/10 border border-primary/20 text-primary text-xs flex items-center gap-3">
          <span className="material-symbols-outlined text-sm">info</span>
          <span>{message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex flex-col gap-2">
          <label className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">
            Verification Key (OTP)
          </label>
          <input
            type="text"
            required
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="123456"
            className="px-4 py-3 bg-surface-container-low border border-outline-variant/20 rounded-lg text-on-surface text-center tracking-[1em] font-mono text-lg focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={loading || otp.length < 4}
          className="w-full mt-2 bg-primary-container text-on-primary py-3 rounded-full font-button text-button hover:bg-secondary-container transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 cursor-pointer"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-on-primary border-t-transparent animate-spin"></div>
              <span>Securing Network...</span>
            </>
          ) : (
            <>
              <span>Authorize Candidate</span>
              <span className="material-symbols-outlined text-sm">check_circle</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-8 text-center border-t border-outline-variant/10 pt-6 flex flex-col gap-3">
        <button
          onClick={handleResend}
          disabled={resending}
          className="text-xs text-primary hover:underline font-bold disabled:opacity-50 cursor-pointer"
        >
          {resending ? "Dispatching..." : "Resend Verification Key"}
        </button>
        <p className="text-xs text-on-surface-variant">
          Incorrect details?{" "}
          <Link href="/register" className="text-[#e5e2e3] hover:underline ml-1 font-bold">
            Restart Application
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 bg-[#0B0B0C] overflow-hidden">
      {/* Background Cinematic Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#7A1F3D]/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full bg-secondary-container/5 blur-[120px] pointer-events-none"></div>

      <Suspense fallback={
        <div className="w-full max-w-md glass-panel rounded-xl p-8 relative z-10 bordeaux-glow flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-t-2 border-primary border-r-2 border-r-transparent animate-spin"></div>
        </div>
      }>
        <OtpVerificationForm />
      </Suspense>
    </div>
  );
}
