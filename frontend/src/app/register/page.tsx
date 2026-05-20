"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await register(name, email, password);
      // Success, proceed to OTP verification page
      router.push(`/verify-otp?email=${encodeURIComponent(email)}`);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to register candidate. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 bg-[#0B0B0C] overflow-hidden">
      {/* Background Cinematic Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#7A1F3D]/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full bg-secondary-container/5 blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md glass-panel rounded-xl p-8 relative z-10 bordeaux-glow">
        <div className="text-center mb-8">
          <h1 className="font-display-lg text-4xl mb-2 text-on-surface tracking-tight">AI Copilot</h1>
          <p className="font-label-sm text-xs text-primary uppercase tracking-widest">Apply for Neural Scanning</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-error-container/10 border border-error/20 text-error text-xs flex items-center gap-3">
            <span className="material-symbols-outlined text-sm">warning</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col gap-2">
            <label className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">
              FullName
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="px-4 py-3 bg-surface-container-low border border-outline-variant/20 rounded-lg text-on-surface text-sm focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">
              Secure Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@domain.com"
              className="px-4 py-3 bg-surface-container-low border border-outline-variant/20 rounded-lg text-on-surface text-sm focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">
              Secure Passphrase
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="px-4 py-3 bg-surface-container-low border border-outline-variant/20 rounded-lg text-on-surface text-sm focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-primary-container text-on-primary py-3 rounded-full font-button text-button hover:bg-secondary-container transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 cursor-pointer"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-on-primary border-t-transparent animate-spin"></div>
                <span>Transmitting Credentials...</span>
              </>
            ) : (
              <>
                <span>Submit Candidacy</span>
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-outline-variant/10 pt-6">
          <p className="text-xs text-on-surface-variant">
            Already verified?{" "}
            <Link href="/login" className="text-primary hover:underline font-bold ml-1">
              Access Console
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
