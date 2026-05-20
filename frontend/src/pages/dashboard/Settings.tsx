"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import ApiService from "@/services/api";

export default function Settings() {
  const { user, refreshProfile } = useAuth();
  
  // Name state
  const [name, setName] = useState(user?.name || "");
  const [nameLoading, setNameLoading] = useState(false);
  const [nameSuccess, setNameSuccess] = useState<string | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);

  // Password state
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passLoading, setPassLoading] = useState(false);
  const [passSuccess, setPassSuccess] = useState<string | null>(null);
  const [passError, setPassError] = useState<string | null>(null);

  const handleUpdateName = async (e: React.FormEvent) => {
    e.preventDefault();
    setNameError(null);
    setNameSuccess(null);
    setNameLoading(true);

    try {
      await ApiService.put("/api/user/update", null, {
        params: { name }
      });
      await refreshProfile();
      setNameSuccess("Your display name has been updated successfully.");
    } catch (err: any) {
      console.error(err);
      setNameError(err.message || "Failed to update profile name.");
    } finally {
      setNameLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassError(null);
    setPassSuccess(null);
    setPassLoading(true);

    try {
      await ApiService.put("/api/user/change-password", null, {
        params: { oldPassword, newPassword }
      });
      setOldPassword("");
      setNewPassword("");
      passSuccess && setPassSuccess("Your passphrase has been updated successfully.");
    } catch (err: any) {
      console.error(err);
      setPassError(err.message || "Failed to alter passphrase. Verify old credentials.");
    } finally {
      setPassLoading(false);
    }
  };

  return (
    <div className="max-w-container-max mx-auto p-4 md:p-margin-desktop flex-1">
      {/* Page Header */}
      <div className="mb-stack-lg">
        <h1 className="font-display-lg text-4xl md:text-display-lg mb-2">Settings</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
          Manage your elite credentials, display persona details, and security parameters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Name and Account Info */}
        <div className="lg:col-span-6 space-y-6">
          <div className="glass-panel rounded-xl p-8 bordeaux-glow space-y-6">
            <h3 className="font-headline-md text-xl flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">person</span>
              <span>Account Credentials</span>
            </h3>

            {nameError && (
              <div className="p-4 rounded-lg bg-error-container/10 border border-error/20 text-error text-xs flex items-center gap-3">
                <span className="material-symbols-outlined text-sm">warning</span>
                <span>{nameError}</span>
              </div>
            )}

            {nameSuccess && (
              <div className="p-4 rounded-lg bg-primary-container/10 border border-primary/20 text-primary text-xs flex items-center gap-3">
                <span className="material-symbols-outlined text-sm">check_circle</span>
                <span>{nameSuccess}</span>
              </div>
            )}

            <form onSubmit={handleUpdateName} className="space-y-4">
              <div className="flex flex-col gap-2">
                <label className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">
                  Verified Identity Email
                </label>
                <input
                  type="email"
                  disabled
                  value={user?.email || ""}
                  className="px-4 py-3 bg-surface-container-lowest/50 border border-outline-variant/10 rounded-lg text-on-surface-variant text-sm cursor-not-allowed"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">
                  Full Display Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter full name"
                  className="px-4 py-3 bg-surface-container-low border border-outline-variant/20 rounded-lg text-on-surface text-sm focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={nameLoading || name === user?.name}
                className="bg-primary-container text-on-primary px-6 py-2 rounded-full font-button text-xs hover:bg-secondary-container transition-all disabled:opacity-40 cursor-pointer flex items-center gap-2"
              >
                {nameLoading && (
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-on-primary border-t-transparent animate-spin"></div>
                )}
                <span>Update Credentials</span>
              </button>
            </form>
          </div>
        </div>

        {/* Password Reset */}
        <div className="lg:col-span-6 space-y-6">
          <div className="glass-panel rounded-xl p-8 bordeaux-glow space-y-6">
            <h3 className="font-headline-md text-xl flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">security</span>
              <span>Security Protocols</span>
            </h3>

            {passError && (
              <div className="p-4 rounded-lg bg-error-container/10 border border-error/20 text-error text-xs flex items-center gap-3">
                <span className="material-symbols-outlined text-sm">warning</span>
                <span>{passError}</span>
              </div>
            )}

            {passSuccess && (
              <div className="p-4 rounded-lg bg-primary-container/10 border border-primary/20 text-primary text-xs flex items-center gap-3">
                <span className="material-symbols-outlined text-sm">check_circle</span>
                <span>{passSuccess}</span>
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div className="flex flex-col gap-2">
                <label className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">
                  Current Passphrase
                </label>
                <input
                  type="password"
                  required
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="••••••••"
                  className="px-4 py-3 bg-surface-container-low border border-outline-variant/20 rounded-lg text-on-surface text-sm focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">
                  New Secure Passphrase
                </label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="px-4 py-3 bg-surface-container-low border border-outline-variant/20 rounded-lg text-on-surface text-sm focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={passLoading || !oldPassword || !newPassword}
                className="bg-primary-container text-on-primary px-6 py-2 rounded-full font-button text-xs hover:bg-secondary-container transition-all disabled:opacity-40 cursor-pointer flex items-center gap-2"
              >
                {passLoading && (
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-on-primary border-t-transparent animate-spin"></div>
                )}
                <span>Update Passphrase</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
