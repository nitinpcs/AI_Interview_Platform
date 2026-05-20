"use client";

import React, { useEffect, useState } from "react";
import ApiService from "@/services/api";
import { Link } from "react-router-dom";

interface QuestionAnswer {
  question: string;
  answer?: string;
  hint?: string;
  feedback?: string;
  score?: number;
  timeTaken?: number;
}

interface InterviewRecord {
  id: string;
  domain: string;
  qaList: QuestionAnswer[];
  completed: boolean;
  averageScore: number;
  strongAreas: string[];
  weakAreas: string[];
  suggestions: string[];
  createdAt?: string;
}

export default function Analytics() {
  const [history, setHistory] = useState<InterviewRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const records = await ApiService.get<InterviewRecord[]>("/api/interview/history");
        setHistory(records || []);
      } catch (e) {
        console.error("Failed to load analytics history", e);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const completedRecords = history.filter((h) => h.completed);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-[#0B0B0C] flex-1">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-t-2 border-primary border-r-2 border-r-transparent animate-spin"></div>
          <p className="font-button text-label-sm uppercase tracking-widest text-on-surface-variant animate-pulse">
            Analyzing Historical Vectors...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-container-max mx-auto p-4 md:p-margin-desktop flex-1">
      {/* Page Header */}
      <div className="mb-stack-lg flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="font-display-lg text-4xl md:text-display-lg mb-2">Performance Analytics</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            A comprehensive historical audit trail of your technical simulations and vector evaluations.
          </p>
        </div>
        <div className="text-right">
          <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">
            Total Completed
          </span>
          <div className="font-headline-md text-3xl font-semibold">
            {completedRecords.length}
          </div>
        </div>
      </div>

      {completedRecords.length === 0 ? (
        <div className="max-w-xl mx-auto glass-panel rounded-xl p-12 text-center bordeaux-glow space-y-6">
          <div className="w-16 h-16 rounded-full bg-primary-container/10 border border-primary/20 flex items-center justify-center text-primary mx-auto">
            <span className="material-symbols-outlined text-3xl">leaderboard</span>
          </div>
          <div>
            <h3 className="font-headline-md text-xl mb-2">No Performance Records</h3>
            <p className="text-sm text-on-surface-variant max-w-xs mx-auto">
              Your historical log is completely clear. Initiate your first technical core simulation to begin plotting data.
            </p>
          </div>
          <Link
            to="/dashboard/simulations"
            className="inline-block bg-primary-container text-on-primary px-8 py-3 rounded-full font-button text-button hover:bg-secondary-container transition-all cursor-pointer"
          >
            Launch Neural Link
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {completedRecords.map((record) => {
            const isExpanded = expandedId === record.id;
            return (
              <div
                key={record.id}
                className="glass-panel rounded-xl overflow-hidden bordeaux-glow transition-all"
              >
                {/* Accordion Trigger Header */}
                <div
                  onClick={() => toggleExpand(record.id)}
                  className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 cursor-pointer hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-full bg-primary-container/10 border border-primary/20 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">psychology</span>
                    </div>
                    <div className="overflow-hidden">
                      <h3 className="font-body-lg text-lg font-bold capitalize truncate">
                        {record.domain}
                      </h3>
                      <p className="text-xs text-on-surface-variant">
                        Sector Evaluation Session
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-8 justify-between w-full md:w-auto">
                    <div className="text-right">
                      <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider block">
                        Average Score
                      </span>
                      <span className="font-headline-md text-xl text-primary font-bold">
                        {record.averageScore} / 10
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform">
                      {isExpanded ? "expand_less" : "expand_more"}
                    </span>
                  </div>
                </div>

                {/* Expanded Details Section */}
                {isExpanded && (
                  <div className="p-6 border-t border-outline-variant/10 bg-surface-container-low/40 space-y-8 animate-fade-in">
                    {/* Strengths and Weaknesses */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h4 className="text-xs text-primary uppercase font-bold tracking-widest flex items-center gap-2">
                          <span className="material-symbols-outlined text-sm font-bold">check_circle</span>
                          <span>Sector Strengths</span>
                        </h4>
                        <ul className="space-y-2 text-sm text-on-surface-variant list-disc list-inside leading-relaxed">
                          {record.strongAreas.map((s, idx) => (
                            <li key={idx}>{s}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-xs text-secondary uppercase font-bold tracking-widest flex items-center gap-2">
                          <span className="material-symbols-outlined text-sm font-bold">warning</span>
                          <span>Improvement vectors</span>
                        </h4>
                        <ul className="space-y-2 text-sm text-on-surface-variant list-disc list-inside leading-relaxed">
                          {record.weakAreas.map((w, idx) => (
                            <li key={idx}>{w}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Suggestions */}
                    <div className="space-y-3 pt-6 border-t border-outline-variant/5">
                      <h4 className="text-xs text-tertiary uppercase font-bold tracking-widest flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">lightbulb</span>
                        <span>Optimization Recommendations</span>
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {record.suggestions.map((s, idx) => (
                          <div
                            key={idx}
                            className="p-4 bg-surface-container-high rounded border border-white/5 text-xs text-on-surface-variant leading-relaxed"
                          >
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Questions & Answers */}
                    <div className="space-y-6 pt-6 border-t border-outline-variant/5">
                      <h4 className="text-xs text-on-surface-variant uppercase font-bold tracking-widest">
                        Historical QA Matrix Transcript
                      </h4>
                      <div className="space-y-4 divide-y divide-outline-variant/5">
                        {record.qaList.map((qa, index) => (
                          <div key={index} className={`pt-4 ${index === 0 ? "pt-0" : ""}`}>
                            <span className="font-mono text-xs text-primary font-bold">Q{index + 1}</span>
                            <h5 className="text-sm font-semibold text-on-surface mt-1 mb-2">
                              {qa.question}
                            </h5>
                            <p className="text-xs text-on-surface-variant italic bg-surface-container-lowest p-3 rounded border border-white/5 whitespace-pre-line leading-relaxed">
                              "{qa.answer || "No response submitted."}"
                            </p>
                            {qa.hint && (
                              <p className="text-xs text-primary/70 mt-2 font-mono flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                                <span>Optimization Hint: "{qa.hint}"</span>
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
