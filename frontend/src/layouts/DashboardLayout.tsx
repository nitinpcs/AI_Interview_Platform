"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate, useLocation, Link, Outlet } from "react-router-dom";

interface SidebarItem {
  name: string;
  href: string;
  icon: string;
}

export default function DashboardLayout() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/login");
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B0C] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-t-2 border-primary border-r-2 border-r-transparent animate-spin"></div>
          <p className="font-button text-label-sm uppercase tracking-widest text-on-surface-variant animate-pulse">
            Synchronizing Neural Matrix...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const sidebarItems: SidebarItem[] = [
    { name: "Overview", href: "/dashboard", icon: "grid_view" },
    { name: "Resume Neural Scan", href: "/dashboard/resume-scan", icon: "neurology" },
    { name: "Simulations", href: "/dashboard/simulations", icon: "psychology" },
    { name: "Performance Analytics", href: "/dashboard/analytics", icon: "leaderboard" },
    { name: "Settings", href: "/dashboard/settings", icon: "settings" },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#e5e2e3] flex flex-col font-body-md flex-1">
      {/* Top Navigation */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-margin-desktop h-20 bg-surface/80 backdrop-blur-lg border-b border-outline-variant/10">
        <Link to="/dashboard" className="font-display-lg text-2xl md:text-3xl text-on-surface tracking-tight font-semibold hover:opacity-90 transition-opacity">
          AI Copilot
        </Link>
        <nav className="hidden md:flex gap-gutter">
          <Link
            className={`font-body-md text-body-md transition-all ${
              pathname === "/dashboard"
                ? "text-primary font-bold border-b-2 border-primary pb-1"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
            to="/dashboard"
          >
            Dashboard
          </Link>
          <Link
            className={`font-body-md text-body-md transition-all ${
              pathname === "/dashboard/simulations"
                ? "text-primary font-bold border-b-2 border-primary pb-1"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
            to="/dashboard/simulations"
          >
            Practice
          </Link>
          <Link
            className={`font-body-md text-body-md transition-all ${
              pathname === "/dashboard/analytics"
                ? "text-primary font-bold border-b-2 border-primary pb-1"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
            to="/dashboard/analytics"
          >
            Analytics
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <button
            onClick={logout}
            className="bg-primary-container text-on-primary px-6 py-2 rounded-full font-button text-button hover:bg-secondary-container transition-all active:scale-95 cursor-pointer"
          >
            Sign Out
          </button>
          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center p-2 text-on-surface"
          >
            <span className="material-symbols-outlined">{mobileMenuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex flex-1 pt-20">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex flex-col fixed left-0 top-20 h-[calc(100vh-80px)] z-40 py-stack-md bg-surface-container border-r border-outline-variant/10 w-64 shadow-xl">
          <div className="px-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-on-primary">person</span>
              </div>
              <div className="overflow-hidden">
                <div className="font-label-sm text-label-sm text-on-surface truncate capitalize">{user.name}</div>
                <div className="text-xs text-on-surface-variant truncate">AI Copilot Member</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {sidebarItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-4 px-6 py-3 transition-all ${
                    active
                      ? "text-on-surface font-bold border-l-4 border-primary bg-primary-container/10"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
                  }`}
                >
                  <span className="material-symbols-outlined" data-icon={item.icon}>
                    {item.icon}
                  </span>
                  <span className="font-body-md text-body-md">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </aside>

        {/* Mobile Sidebar overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-20 bg-black/60 z-30 lg:hidden" onClick={() => setMobileMenuOpen(false)}>
            <aside
              className="w-64 h-full bg-surface-container border-r border-outline-variant/10 flex flex-col py-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-primary">person</span>
                  </div>
                  <div>
                    <div className="font-label-sm text-label-sm text-on-surface capitalize truncate">{user.name}</div>
                    <div className="text-xs text-on-surface-variant">AI Member</div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                {sidebarItems.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-4 px-6 py-3 transition-all ${
                        active
                          ? "text-on-surface font-bold border-l-4 border-primary bg-primary-container/10"
                          : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
                      }`}
                    >
                      <span className="material-symbols-outlined" data-icon={item.icon}>
                        {item.icon}
                      </span>
                      <span className="font-body-md text-body-md">{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </aside>
          </div>
        )}

        {/* Page Content area */}
        <main className="flex-1 lg:pl-64 min-h-[calc(100vh-80px)] flex flex-col">
          <div className="flex-grow">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="w-full lg:pl-64 py-stack-lg px-4 md:px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-gutter bg-surface-container-lowest border-t border-outline-variant/10">
        <div className="font-headline-md text-lg text-on-surface font-semibold tracking-wider">AI COPILOT</div>
        <div className="flex gap-4 md:gap-8 flex-wrap justify-center">
          <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" to="#">Privacy</Link>
          <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" to="#">Terms</Link>
          <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" to="#">API</Link>
          <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" to="#">Careers</Link>
        </div>
        <div className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant text-center">
          © 2026 AI COPILOT. DEFINING THE STANDARD.
        </div>
      </footer>
    </div>
  );
}
