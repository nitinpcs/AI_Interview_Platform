"use client";

import React, { useState, useEffect } from "react";
import ApiService from "@/services/api";

interface QuestionAnswer {
  question: string;
  answer?: string;
  hint?: string;
  feedback?: string;
  score?: number;
  timeTaken?: number;
}

interface InterviewModel {
  id: string;
  domain: string;
  qaList: QuestionAnswer[];
  currentQuestionIndex: number;
  completed: boolean;
  averageScore: number;
  strongAreas: string[];
  weakAreas: string[];
  suggestions: string[];
}

export default function Simulations() {
  // Phase management: "SETUP" | "LOADING" | "ACTIVE" | "HINT" | "COMPLETED"
  const [phase, setPhase] = useState<"SETUP" | "LOADING" | "ACTIVE" | "HINT" | "COMPLETED">("SETUP");
  const [domain, setDomain] = useState("");
  const [interview, setInterview] = useState<InterviewModel | null>(null);
  const [currentAnswer, setCurrentAnswer] = useState("");
  
  // Timer state
  const [seconds, setSeconds] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [loadingText, setLoadingText] = useState("");

  const domainsList = [
    "Java Spring Boot Backend",
    "React Frontend Engineering",
    "MongoDB Database Systems",
    "Docker & Kubernetes DevOps",
    "DSA & Complex Algorithms",
    "Distributed System Design"
  ];

  // Active Timer Tick
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (phase === "ACTIVE") {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [phase]);

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStart = async (selectedDomain: string) => {
    const chosenDomain = selectedDomain || domain || "General Architecture";
    setPhase("LOADING");
    setLoadingText("Synchronizing Core Directives...");
    
    setTimeout(() => {
      setLoadingText("Establishing Secure Neural link...");
    }, 1500);

    try {
      const res = await ApiService.post<InterviewModel>("/api/interview/start", null, {
        params: { domain: chosenDomain }
      });
      setInterview(res);
      setSeconds(0);
      setCurrentAnswer("");
      setPhase("ACTIVE");
    } catch (e) {
      console.error(e);
      alert("Failed to start session. Verify connection.");
      setPhase("SETUP");
    }
  };

  const handleSubmitAnswer = async () => {
    if (!interview || !currentAnswer.trim()) return;

    setSubmitting(true);
    setLoadingText("Evaluating response vectors...");

    try {
      const res = await ApiService.post<InterviewModel>("/api/interview/answer", null, {
        params: { interviewId: interview.id, answer: currentAnswer }
      });
      
      setInterview(res);
      
      // Determine if completed or if we show intermediate hint
      if (res.completed) {
        setPhase("LOADING");
        setLoadingText("Synthesizing Final Cognitive Scorecard...");
        setTimeout(() => {
          setPhase("COMPLETED");
        }, 2000);
      } else {
        setPhase("HINT");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to transmit answer.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleProceedFromHint = () => {
    if (!interview) return;
    setSeconds(0);
    setCurrentAnswer("");
    setPhase("ACTIVE");
  };

  // 1. SETUP PHASE RENDER
  if (phase === "SETUP") {
    return (
      <div className="max-w-container-max mx-auto p-4 md:p-margin-desktop flex-1">
        <div className="mb-stack-lg">
          <h1 className="font-display-lg text-4xl md:text-display-lg mb-2">Neural Simulation</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            Select a specialized technical core domain to initiate your high-concurrency evaluation matrix.
          </p>
        </div>

        <div className="max-w-xl mx-auto glass-panel rounded-xl p-8 bordeaux-glow space-y-8 mt-8">
          <div className="text-center">
            <span className="material-symbols-outlined text-5xl text-primary mb-3">psychology</span>
            <h2 className="font-headline-md text-2xl font-semibold">Initiate Neural Link</h2>
            <p className="text-sm text-on-surface-variant mt-2">
              Select one of the pre-optimized sector domains below, or enter a custom target.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {domainsList.map((d) => (
              <button
                key={d}
                onClick={() => handleStart(d)}
                className="p-4 rounded-lg bg-surface-container border border-outline-variant/10 text-left hover:border-primary/40 hover:bg-primary-container/5 transition-all text-sm font-semibold cursor-pointer"
              >
                {d}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-4 border-t border-outline-variant/10">
            <label className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">
              Custom Engineering domain
            </label>
            <div className="flex gap-4">
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="e.g. Next.js App Routing, AWS Cloud Scale"
                className="flex-1 px-4 py-3 bg-surface-container-low border border-outline-variant/20 rounded-lg text-on-surface text-sm focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button
                onClick={() => handleStart(domain)}
                disabled={!domain.trim()}
                className="bg-primary-container text-on-primary px-6 py-2 rounded-lg font-button text-button hover:bg-secondary-container transition-all disabled:opacity-40 cursor-pointer"
              >
                Initialize
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. LOADING SPIN STAGES
  if (phase === "LOADING" || submitting) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-[#0B0B0C] flex-1">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-12 h-12 rounded-full border-t-2 border-primary border-r-2 border-r-transparent animate-spin"></div>
          <div className="font-label-sm text-xs text-primary uppercase tracking-widest animate-pulse">
            Neural link actively processing
          </div>
          <p className="text-sm text-on-surface-variant max-w-xs">{loadingText}</p>
        </div>
      </div>
    );
  }

  // 3. ACTIVE SIMULATION VIEW
  if (phase === "ACTIVE" && interview) {
    const qIndex = interview.currentQuestionIndex;
    const currentQA = interview.qaList[qIndex];

    return (
      <div className="max-w-container-max mx-auto p-4 md:p-margin-desktop flex-1">
        {/* Active Header */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-outline-variant/10 pb-6">
          <div>
            <span className="font-label-sm text-xs text-primary uppercase tracking-widest font-bold">
              Simulation Sector
            </span>
            <h1 className="font-headline-md text-2xl font-semibold capitalize">{interview.domain}</h1>
          </div>
          <div className="flex gap-8">
            <div className="text-right">
              <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">Metrics</span>
              <div className="font-headline-md text-lg font-mono text-[#e5e2e3]">
                Question {qIndex + 1} of 5
              </div>
            </div>
            <div className="text-right">
              <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">Elapsed Time</span>
              <div className="font-headline-md text-lg font-mono text-primary flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span>{formatTime(seconds)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Question & Answer Panels */}
        <div className="space-y-6">
          <div className="glass-panel rounded-xl p-8 bordeaux-glow">
            <span className="font-label-sm text-xs text-primary uppercase tracking-widest font-bold">
              Active prompt directive
            </span>
            <p className="font-display-lg text-xl md:text-2xl mt-4 leading-relaxed font-medium">
              {currentQA.question}
            </p>
          </div>

          <div className="glass-panel rounded-xl p-6 bordeaux-glow space-y-4">
            <label className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">
              Candidate Response Matrix
            </label>
            <textarea
              required
              rows={8}
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Formulate your detailed technical and architectural response here..."
              className="w-full p-4 bg-surface-container-low border border-outline-variant/20 rounded-lg text-on-surface text-sm focus:outline-none focus:border-primary/50 transition-colors resize-none leading-relaxed font-body-md"
            ></textarea>
            
            <div className="flex justify-between items-center">
              <span className="text-xs text-on-surface-variant">
                Word count: {currentAnswer.trim().split(/\s+/).filter(Boolean).length}
              </span>
              <button
                onClick={handleSubmitAnswer}
                disabled={!currentAnswer.trim()}
                className="bg-primary-container text-on-primary px-8 py-3 rounded-full font-button text-button hover:bg-secondary-container transition-all disabled:opacity-40 flex items-center gap-3 cursor-pointer"
              >
                <span>Transmit Response</span>
                <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. INTERMEDIATE HINT PANEL VIEW
  if (phase === "HINT" && interview) {
    // Retrieve previous QA element (which just received a hint response)
    const prevIndex = interview.currentQuestionIndex - 1;
    const prevQA = interview.qaList[prevIndex];

    return (
      <div className="max-w-container-max mx-auto p-4 md:p-margin-desktop flex-1">
        <div className="mb-stack-lg">
          <h1 className="font-display-lg text-4xl mb-2 text-on-surface">Neural Feedback</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            AI Copilot has scanned your response vector and computed a performance feedback vector.
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-6 mt-8">
          <div className="glass-panel rounded-xl p-6 bordeaux-glow">
            <h3 className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider mb-2">Prompt</h3>
            <p className="text-sm italic leading-relaxed text-on-surface">{prevQA.question}</p>
          </div>

          <div className="glass-panel rounded-xl p-6 bordeaux-glow">
            <h3 className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider mb-2">Your Answer</h3>
            <p className="text-sm leading-relaxed text-on-surface-variant whitespace-pre-line">{prevQA.answer}</p>
          </div>

          {prevQA.hint && (
            <div className="p-6 rounded-xl bg-primary-container/10 border border-primary/20 bordeaux-glow space-y-3">
              <div className="flex items-center gap-3 text-primary font-label-sm text-xs uppercase tracking-widest font-bold">
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                <span>Copilot Neural Optimization Hint</span>
              </div>
              <p className="text-sm italic leading-relaxed text-on-surface">
                "{prevQA.hint}"
              </p>
            </div>
          )}

          <div className="text-right">
            <button
              onClick={handleProceedFromHint}
              className="bg-primary-container text-on-primary px-8 py-3 rounded-full font-button text-button hover:bg-secondary-container transition-all flex items-center gap-3 cursor-pointer ml-auto"
            >
              <span>Acknowledge & Proceed</span>
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 5. COMPLETED FINAL REPORT RENDER
  if (phase === "COMPLETED" && interview) {
    return (
      <div className="max-w-container-max mx-auto p-4 md:p-margin-desktop flex-1">
        {/* Scorecard Header */}
        <div className="mb-stack-lg flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-display-lg text-4xl md:text-display-lg mb-2">Neural Evaluation</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              Performance analysis and cognitive matrix scorecard compiled on your simulation session.
            </p>
          </div>
          <button
            onClick={() => setPhase("SETUP")}
            className="bg-primary-container text-on-primary px-6 py-2 rounded-full font-button text-button hover:bg-secondary-container transition-all cursor-pointer"
          >
            Re-initiate simulation
          </button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Radial score gauge */}
          <div className="md:col-span-4 glass-panel rounded-xl p-stack-md flex flex-col items-center justify-between text-center bordeaux-glow min-h-[350px]">
            <div className="w-full flex justify-between items-start mb-6">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Session Score</span>
              <span className="material-symbols-outlined text-primary">emoji_events</span>
            </div>
            <div
              className="radial-progress"
              style={{
                "--value": Math.round(interview.averageScore * 10),
                "--color": "#7A1F3D",
              } as React.CSSProperties}
            >
              <span className="font-headline-md text-3xl font-semibold">
                {interview.averageScore}
                <span className="text-xl">/10</span>
              </span>
            </div>
            <div className="mt-8">
              <h3 className="font-headline-md text-2xl text-primary mb-2">Zenith Status</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Your performance matches high-capacity technical candidates.
              </p>
            </div>
          </div>

          {/* Strengths and Weaknesses */}
          <div className="md:col-span-8 glass-panel rounded-xl p-stack-md bordeaux-glow space-y-6 min-h-[350px] flex flex-col justify-between">
            <h2 className="font-headline-md text-2xl font-semibold border-b border-outline-variant/10 pb-4">
              AI Skill Vectors Mapping
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 pt-2">
              <div className="space-y-3">
                <h4 className="text-xs text-primary uppercase font-bold tracking-widest flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span>Technical Strengths</span>
                </h4>
                <ul className="space-y-2 text-sm text-on-surface-variant list-disc list-inside leading-relaxed">
                  {interview.strongAreas.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs text-secondary uppercase font-bold tracking-widest flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">warning</span>
                  <span>Improvement Vectors</span>
                </h4>
                <ul className="space-y-2 text-sm text-on-surface-variant list-disc list-inside leading-relaxed">
                  {interview.weakAreas.map((w, idx) => (
                    <li key={idx}>{w}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Recommendations suggestions */}
          <div className="md:col-span-12 glass-panel rounded-xl p-stack-md bordeaux-glow space-y-6">
            <h2 className="font-headline-md text-2xl font-semibold">Strategic Roadmaps</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {interview.suggestions.map((s, idx) => (
                <div key={idx} className="p-6 bg-surface-container-high rounded-lg border border-white/5 space-y-3">
                  <div className="w-10 h-10 rounded-full bg-primary-container/10 border border-primary/20 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-sm">lightbulb</span>
                  </div>
                  <h4 className="font-body-lg text-base font-bold">Vector Recommendation {idx + 1}</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{s}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Transcript review */}
          <div className="md:col-span-12 glass-panel rounded-xl p-stack-md bordeaux-glow space-y-6">
            <h2 className="font-headline-md text-2xl font-semibold">Simulation Transcript Matrix</h2>
            <div className="space-y-6 divide-y divide-outline-variant/10">
              {interview.qaList.map((qa, index) => (
                <div key={index} className={`pt-6 ${index === 0 ? "pt-0" : ""}`}>
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <span className="px-3 py-1 rounded bg-primary-container/20 text-primary text-xs font-bold font-mono">
                      Q{index + 1}
                    </span>
                    {qa.timeTaken && (
                      <span className="text-xs text-on-surface-variant flex items-center gap-1.5 font-mono">
                        <span className="material-symbols-outlined text-sm">schedule</span>
                        <span>{qa.timeTaken}s taken</span>
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-semibold mb-2 leading-relaxed text-on-surface">
                    {qa.question}
                  </h4>
                  <p className="text-xs text-on-surface-variant italic bg-surface-container-lowest p-4 rounded border border-white/5 whitespace-pre-line leading-relaxed mb-3">
                    "{qa.answer || "No response provided."}"
                  </p>
                  {qa.hint && (
                    <p className="text-xs text-primary flex items-center gap-2 font-mono">
                      <span className="material-symbols-outlined text-sm">auto_awesome</span>
                      <span>Hint: {qa.hint}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
