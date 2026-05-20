"use client";

import React, { useState, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import ApiService from "@/services/api";

export default function ResumeScan() {
  const { user, refreshProfile } = useAuth();
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [scanStep, setScanStep] = useState("");
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      await uploadFile(file);
    }
  };

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      await uploadFile(file);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  const uploadFile = async (file: File) => {
    if (file.type !== "application/pdf") {
      setError("Candidacy scanning is restricted to standard PDF matrices.");
      return;
    }

    setError(null);
    setSuccess(null);
    setUploading(true);

    const steps = [
      "Establishing link with neural scan layer...",
      "Extracting raw PDF text characters...",
      "Running semantic tokenization filters...",
      "Analyzing technical skill vectors...",
      "Mapping capability profiles..."
    ];

    let currentStep = 0;
    setScanStep(steps[0]);

    const stepInterval = setInterval(() => {
      currentStep++;
      if (currentStep < steps.length) {
        setScanStep(steps[currentStep]);
      }
    }, 1200);

    try {
      const formData = new FormData();
      formData.append("file", file);

      await ApiService.post("/api/resume/upload", formData);
      
      clearInterval(stepInterval);
      setScanStep("Vector analysis complete. Syncing metrics...");
      
      await refreshProfile();
      
      setSuccess("Your resume has been parsed and integrated successfully!");
    } catch (err: any) {
      clearInterval(stepInterval);
      setError(err.message || "Failed to scan resume. Verify format integrity.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-container-max mx-auto p-4 md:p-margin-desktop flex-1">
      {/* Page Header */}
      <div className="mb-stack-lg">
        <h1 className="font-display-lg text-4xl md:text-display-lg mb-2">Resume Neural Scan</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
          Upload your professional resume to parse your core technical capabilities and feed the AI interviewer.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Upload Container */}
        <div className="lg:col-span-7 space-y-6">
          <form
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onSubmit={(e) => e.preventDefault()}
            className={`w-full h-80 rounded-xl border-2 border-dashed flex flex-col items-center justify-center p-6 text-center transition-all glass-panel bordeaux-glow ${
              dragActive ? "border-primary bg-primary-container/10 scale-[1.02]" : "border-outline-variant/30"
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleChange}
              accept=".pdf"
              className="hidden"
            />

            {uploading ? (
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border-t-2 border-primary border-r-2 border-r-transparent animate-spin"></div>
                <div className="font-label-sm text-xs text-primary uppercase tracking-widest animate-pulse">
                  Neural Scanning In Progress
                </div>
                <p className="text-sm text-on-surface-variant max-w-xs">{scanStep}</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 cursor-pointer" onClick={onButtonClick}>
                <div className="w-16 h-16 rounded-full bg-primary-container/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">cloud_upload</span>
                </div>
                <div>
                  <h3 className="font-headline-md text-xl mb-1">Drag & Drop Resume</h3>
                  <p className="text-sm text-on-surface-variant max-w-xs">
                    Support PDF format. The parsed skills will immediately configure your simulation domain questions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onButtonClick();
                  }}
                  className="bg-primary-container text-on-primary px-6 py-2 rounded-full font-button text-xs hover:bg-secondary-container transition-all cursor-pointer"
                >
                  Choose Local File
                </button>
              </div>
            )}
          </form>

          {error && (
            <div className="p-4 rounded-lg bg-error-container/10 border border-error/20 text-error text-xs flex items-center gap-3 animate-fade-in">
              <span className="material-symbols-outlined text-sm">warning</span>
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="p-4 rounded-lg bg-primary-container/10 border border-primary/20 text-primary text-xs flex items-center gap-3 animate-fade-in">
              <span className="material-symbols-outlined text-sm">check_circle</span>
              <span>{success}</span>
            </div>
          )}
        </div>

        {/* Skills View Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel rounded-xl p-6 bordeaux-glow">
            <h3 className="font-headline-md text-xl mb-4 flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">neurology</span>
              <span>Parsed Skill matrix</span>
            </h3>

            {user?.skills && user.skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {user.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 rounded-full bg-primary-container/10 border border-primary/20 text-primary font-body-md text-xs uppercase tracking-wider font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">
                  description
                </span>
                <p className="text-sm text-on-surface-variant">
                  No skill parameters detected. Upload your resume to initiate vector scanning.
                </p>
              </div>
            )}
          </div>

          {/* Full resume display */}
          {user?.resumeText && (
            <details className="glass-panel rounded-xl p-6 bordeaux-glow group cursor-pointer">
              <summary className="font-headline-md text-lg font-semibold list-none flex justify-between items-center">
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">receipt_long</span>
                  <span>Extracted Raw Text</span>
                </span>
                <span className="material-symbols-outlined group-open:rotate-180 transition-transform">
                  expand_more
                </span>
              </summary>
              <div className="mt-4 pt-4 border-t border-outline-variant/10 max-h-60 overflow-y-auto font-mono text-xs text-on-surface-variant whitespace-pre-line leading-relaxed scrollbar-thin">
                {user.resumeText}
              </div>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}
