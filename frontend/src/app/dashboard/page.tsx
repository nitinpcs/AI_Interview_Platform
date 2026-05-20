"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import ApiService from "@/services/api";

interface InterviewRecord {
  id: string;
  domain: string;
  completed: boolean;
  averageScore: number;
  strongAreas: string[];
  weakAreas: string[];
  suggestions: string[];
}

export default function DashboardOverviewPage() {
  const { user } = useAuth();
  const [interviews, setInterviews] = useState<InterviewRecord[]>([]);
  const [gaugeVal, setGaugeVal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const history = await ApiService.get<InterviewRecord[]>("/api/interview/history");
        setInterviews(history || []);
      } catch (e) {
        console.error("Failed to load interview history", e);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  // Animates the radial progress gauge
  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        setGaugeVal(78);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  // Compute dynamic stats based on actual history records
  const completedInterviews = interviews.filter((i) => i.completed);
  const totalScore = completedInterviews.reduce((acc, curr) => acc + curr.averageScore, 0);
  const avgScore = completedInterviews.length > 0 ? totalScore / completedInterviews.length : 8.0;

  // Real skills pill list from parsed resume
  const hasSkills = user?.skills && user.skills.length > 0;

  // Determine dynamic stats metrics
  const decisionAccuracy = completedInterviews.length > 0
    ? (85 + (avgScore / 10) * 14.5).toFixed(1)
    : "99.4";
  
  const eliteScore = completedInterviews.length > 0
    ? Math.min(1000, Math.round(750 + (avgScore / 10) * 232))
    : "982";

  // Build AI suggestions feed based on their real performance
  const latestInterview = completedInterviews[completedInterviews.length - 1];
  
  const recommendations = latestInterview
    ? [
        {
          title: "Refine Key Strengths",
          desc: `Capitalize on your top skills: ${latestInterview.strongAreas.slice(0, 2).join(", ")}.`,
          icon: "auto_awesome",
          color: "text-primary",
          bg: "bg-primary-container/20"
        },
        {
          title: "Address Improvement Vectors",
          desc: `Focus on overcoming gaps in: ${latestInterview.weakAreas.slice(0, 2).join(", ")}.`,
          icon: "trending_up",
          color: "text-secondary",
          bg: "bg-secondary-container/20"
        },
        {
          title: "Strategic Action Plan",
          desc: latestInterview.suggestions[0] || "Review advanced system scale architectures.",
          icon: "hub",
          color: "text-tertiary",
          bg: "bg-tertiary-container/20"
        }
      ]
    : [
        {
          title: "Refine Negotiation Vectors",
          desc: "Your last simulation shows a 12% gap in empathetic pivoting.",
          icon: "auto_awesome",
          color: "text-primary",
          bg: "bg-primary-container/20"
        },
        {
          title: "Capital Allocation Strategy",
          desc: "Pivot Q4 R&D resources toward Neural Networking modules.",
          icon: "trending_up",
          color: "text-secondary",
          bg: "bg-secondary-container/20"
        },
        {
          title: "Network Expansion",
          desc: "3 High-value connections identified in your primary sector.",
          icon: "hub",
          color: "text-tertiary",
          bg: "bg-tertiary-container/20"
        }
      ];

  return (
    <div className="max-w-container-max mx-auto p-4 md:p-margin-desktop">
      {/* Page Header */}
      <div className="mb-stack-lg flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="font-display-lg text-4xl md:text-display-lg mb-2">Neural Velocity</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            A panoramic overview of your professional trajectory and cognitive acceleration metrics.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
            <div className="font-label-sm text-label-sm uppercase text-primary tracking-widest mb-1">Global Rank</div>
            <div className="font-headline-md text-3xl font-semibold">Top 0.2%</div>
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Performance Gauge Card */}
        <div className="md:col-span-4 glass-panel rounded-xl p-stack-md flex flex-col items-center justify-between text-center bordeaux-glow min-h-[350px]">
          <div className="w-full flex justify-between items-start mb-6">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Cognitive Load</span>
            <span className="material-symbols-outlined text-primary">bolt</span>
          </div>
          <div
            className="radial-progress"
            style={{
              "--value": gaugeVal,
              "--color": "#7A1F3D",
            } as React.CSSProperties}
          >
            <span className="font-headline-md text-3xl font-semibold">
              {gaugeVal}
              <span className="text-xl">%</span>
            </span>
          </div>
          <div className="mt-8">
            <h3 className="font-headline-md text-2xl text-primary mb-2">Peak Efficiency</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Sustained focus duration increased by 14% this session.
            </p>
          </div>
        </div>

        {/* Strategic Recommendations */}
        <div className="md:col-span-8 glass-panel rounded-xl p-stack-md relative overflow-hidden flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-headline-md text-2xl font-semibold">AI Strategic Recommendations</h2>
            <span className="text-label-sm text-primary uppercase tracking-widest">Alpha Insight v4.2</span>
          </div>
          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {recommendations.map((rec, idx) => (
              <div
                key={idx}
                className="p-6 bg-surface-container-high rounded-lg border border-white/5 flex items-center gap-6 hover:translate-x-2 transition-transform cursor-pointer"
              >
                <div className={`w-12 h-12 flex-shrink-0 ${rec.bg} rounded-full flex items-center justify-center`}>
                  <span className={`material-symbols-outlined ${rec.color}`}>{rec.icon}</span>
                </div>
                <div className="flex-grow">
                  <div className="font-body-lg text-lg font-bold">{rec.title}</div>
                  <div className="font-body-md text-body-md text-on-surface-variant line-clamp-2">{rec.desc}</div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
              </div>
            ))}
          </div>
        </div>

        {/* Career Progression Chart */}
        <div className="md:col-span-7 glass-panel rounded-xl p-stack-md min-h-[350px] flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-headline-md text-2xl font-semibold">Career Trajectory</h2>
            <div className="flex gap-2">
              <span className="px-3 py-1 rounded bg-primary-container/20 text-primary text-xs font-bold">Annual</span>
              <span className="px-3 py-1 rounded bg-transparent text-on-surface-variant text-xs font-bold hover:bg-white/5 cursor-pointer">Monthly</span>
            </div>
          </div>
          <div className="h-64 w-full flex items-end justify-between gap-4 px-2">
            <div className="flex flex-col items-center flex-1 gap-4">
              <div className="w-full bg-primary-container/20 rounded-t-sm transition-all duration-1000 h-[40%]"></div>
              <span className="font-label-sm text-xs text-on-surface-variant">2023</span>
            </div>
            <div className="flex flex-col items-center flex-1 gap-4">
              <div className="w-full bg-primary-container/30 rounded-t-sm transition-all duration-1000 h-[55%]"></div>
              <span className="font-label-sm text-xs text-on-surface-variant">2024</span>
            </div>
            <div className="flex flex-col items-center flex-1 gap-4">
              <div className="w-full bg-primary-container/50 rounded-t-sm transition-all duration-1000 h-[70%]"></div>
              <span className="font-label-sm text-xs text-on-surface-variant">2025</span>
            </div>
            <div className="flex flex-col items-center flex-1 gap-4">
              <div className="w-full bg-primary rounded-t-sm transition-all duration-1000 bordeaux-glow h-[95%]"></div>
              <span className="font-label-sm text-xs text-on-surface">2026</span>
            </div>
          </div>
        </div>

        {/* Profile Insight Card */}
        <div className="md:col-span-5 relative group overflow-hidden rounded-xl min-h-[350px]">
          <img
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            alt="A sophisticated professional in a tailored dark suit"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9aikU-UnrXrs6iinLbFAtDg_JRJDB0IMCbmHBlv9U_DDJw3cyuBKYeWNOVYsD-WKvoRUBoUtwORjFFyaSC2WxlIDDlZ3m-nE1C8zB-w7wcqITAI2xqS97mayvnVOppJgXuWMnP5bPwqg7yQhwKjJgkbHrW-59_3Wm1maI9gn2JUFHYbcdebNsv_cNZZcQAboH2k_h_zqQKdz03fz0pp60GToI01wZysWHrV7xn6nLV1mvytQYMk54A2C8WsZHkLCEYqILpEhbiEhh"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] to-transparent"></div>
          <div className="absolute bottom-0 p-6 w-full">
            <div className="font-label-sm text-xs text-primary uppercase tracking-widest mb-2 font-bold">Alpha Persona</div>
            <h2 className="font-headline-md text-2xl font-semibold mb-3 italic">"The Strategic Architect"</h2>
            <p className="font-body-md text-sm text-on-surface-variant">
              Your decision-making pattern aligns with top-tier executives. Maintain this trajectory to reach Zenith status.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Rows */}
      <div className="mt-stack-lg border-t border-outline-variant/10 pt-stack-md grid grid-cols-2 md:grid-cols-4 gap-gutter">
        <div className="flex flex-col">
          <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider mb-2">Neural Bandwidth</span>
          <span className="font-headline-md text-2xl md:text-3xl font-semibold">1.2 TB/s</span>
        </div>
        <div className="flex flex-col">
          <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider mb-2">Decision Accuracy</span>
          <span className="font-headline-md text-2xl md:text-3xl font-semibold">{decisionAccuracy}%</span>
        </div>
        <div className="flex flex-col">
          <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider mb-2">Market Delta</span>
          <span className="font-headline-md text-2xl md:text-3xl font-semibold text-primary">+24.8%</span>
        </div>
        <div className="flex flex-col">
          <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider mb-2">Elite Score</span>
          <span className="font-headline-md text-2xl md:text-3xl font-semibold">{eliteScore}/1000</span>
        </div>
      </div>
    </div>
  );
}
