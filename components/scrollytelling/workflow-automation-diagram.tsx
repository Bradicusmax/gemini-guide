"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface WorkflowStage {
  id: string;
  label: string;
  sublabel: string;
  icon: "email" | "gemini" | "document";
}

const stages: WorkflowStage[] = [
  { id: "input", label: "Input", sublabel: "Email Request", icon: "email" },
  { id: "process", label: "Gemini", sublabel: "AI Processing", icon: "gemini" },
  { id: "output", label: "Output", sublabel: "Generated Response", icon: "document" },
];

function EmailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect x="4" y="10" width="40" height="28" rx="2" stroke="currentColor" strokeWidth="2.5" fill="none" />
      <path d="M4 14L24 28L44 14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="4" y1="38" x2="18" y2="26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="44" y1="38" x2="30" y2="26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function GeminiIcon({ className, animate }: { className?: string; animate?: boolean }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className, animate && "animate-pulse")}
    >
      {/* Outer ring */}
      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.3" />
      {/* Inner ring */}
      <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="2.5" fill="none" />
      {/* Center dot */}
      <circle cx="24" cy="24" r="5" fill="currentColor" />
      {/* Sparkle rays */}
      <path d="M24 4V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 38V44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 24H10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M38 24H44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Diagonal rays */}
      <path d="M9.86 9.86L14.1 14.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      <path d="M33.9 33.9L38.14 38.14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      <path d="M9.86 38.14L14.1 33.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      <path d="M33.9 14.1L38.14 9.86" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

function DocumentIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Document base */}
      <path
        d="M8 6C8 4.89543 8.89543 4 10 4H30L40 14V42C40 43.1046 39.1046 44 38 44H10C8.89543 44 8 43.1046 8 42V6Z"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
      />
      {/* Folded corner */}
      <path d="M30 4V14H40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Text lines */}
      <line x1="14" y1="22" x2="34" y2="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="14" y1="28" x2="34" y2="28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="14" y1="34" x2="26" y2="34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Check mark */}
      <path d="M30 32L33 35L38 29" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function NodeIcon({ type, animate }: { type: WorkflowStage["icon"]; animate?: boolean }) {
  const iconClass = "w-10 h-10 md:w-12 md:h-12";
  
  switch (type) {
    case "email":
      return <EmailIcon className={iconClass} />;
    case "gemini":
      return <GeminiIcon className={iconClass} animate={animate} />;
    case "document":
      return <DocumentIcon className={iconClass} />;
  }
}

export function WorkflowAutomationDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [animationStage, setAnimationStage] = useState(0);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
          // Start animation sequence
          let stage = 0;
          const interval = setInterval(() => {
            stage++;
            setAnimationStage(stage);
            if (stage >= 6) {
              clearInterval(interval);
            }
          }, 500);
        }
      },
      { threshold: 0.4 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasTriggered]);

  // Animation stages:
  // 0: Nothing visible
  // 1: Input node appears
  // 2: First connector starts drawing
  // 3: Gemini node appears + pulse
  // 4: Second connector starts drawing
  // 5: Output node appears
  // 6: All annotations appear

  return (
    <div
      ref={containerRef}
      className="relative bg-card border-2 border-border p-6 md:p-10 overflow-hidden"
    >
      {/* Background subtle pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #0066FF 1px, transparent 0)`,
          backgroundSize: '24px 24px'
        }} />
      </div>

      <div className="relative z-10">
        {/* Title */}
        <h4 className="text-lg font-bold mb-8 text-center">
          Automated Workflow Pipeline
        </h4>

        {/* Workflow Diagram */}
        <div className="relative flex items-center justify-between gap-4 md:gap-8 min-h-[200px]">
          {/* Stage 1: Input Node */}
          <div
            className={cn(
              "flex flex-col items-center gap-3 transition-all duration-500",
              animationStage >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <div className={cn(
              "w-20 h-20 md:w-24 md:h-24 bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center text-emerald-600 transition-all duration-300",
              animationStage >= 1 && "shadow-[3px_3px_0_0_rgba(16,185,129,0.3)]"
            )}>
              <NodeIcon type="email" />
            </div>
            <div className={cn(
              "text-center transition-all duration-500 delay-200",
              animationStage >= 6 ? "opacity-100" : "opacity-0"
            )}>
              <p className="font-bold text-sm">Input</p>
              <p className="text-xs text-muted-foreground">Email Request</p>
            </div>
          </div>

          {/* Connector 1 */}
          <div className="flex-1 relative h-2 flex items-center">
            <svg className="w-full h-8" preserveAspectRatio="none" viewBox="0 0 100 20">
              {/* Connector line background */}
              <line
                x1="0" y1="10" x2="100" y2="10"
                stroke="#D1D9E6"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
              {/* Animated connector line */}
              <line
                x1="0" y1="10" x2="100" y2="10"
                stroke="#0066FF"
                strokeWidth="3"
                strokeLinecap="round"
                className={cn(
                  "transition-all duration-700",
                  animationStage >= 2 ? "opacity-100" : "opacity-0"
                )}
                style={{
                  strokeDasharray: "100",
                  strokeDashoffset: animationStage >= 2 ? "0" : "100",
                  transition: "stroke-dashoffset 0.7s ease-out"
                }}
              />
              {/* Arrow head */}
              <polygon
                points="95,5 100,10 95,15"
                fill="#0066FF"
                className={cn(
                  "transition-all duration-300",
                  animationStage >= 2 ? "opacity-100" : "opacity-0"
                )}
                style={{ transitionDelay: "0.5s" }}
              />
            </svg>
            {/* Data flow particles */}
            {animationStage >= 2 && (
              <div className="absolute inset-0 flex items-center overflow-hidden">
                <div className="animate-flow-particle w-2 h-2 rounded-full bg-[#0066FF] opacity-60" />
              </div>
            )}
          </div>

          {/* Stage 2: Gemini Node (Center) */}
          <div
            className={cn(
              "flex flex-col items-center gap-3 transition-all duration-500 relative",
              animationStage >= 3 ? "opacity-100 scale-100" : "opacity-0 scale-75"
            )}
          >
            {/* Pulse ring effect */}
            {animationStage >= 3 && animationStage < 5 && (
              <>
                <div className="absolute inset-0 flex items-center justify-center -translate-y-3">
                  <div className="w-28 h-28 md:w-32 md:h-32 rounded-full border-2 border-[#0066FF] animate-ping opacity-20" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center -translate-y-3">
                  <div className="w-32 h-32 md:w-36 md:h-36 rounded-full border border-[#0066FF] animate-pulse opacity-10" />
                </div>
              </>
            )}
            <div className={cn(
              "w-24 h-24 md:w-28 md:h-28 bg-[#E6F0FF] border-3 border-[#0066FF] flex items-center justify-center text-[#0066FF] transition-all duration-300 relative z-10",
              animationStage >= 3 && "shadow-[4px_4px_0_0_rgba(0,102,255,0.3)]",
              animationStage >= 3 && animationStage < 5 && "animate-subtle-pulse"
            )}
            style={{ borderWidth: '3px' }}
            >
              <NodeIcon type="gemini" animate={animationStage >= 3 && animationStage < 5} />
            </div>
            <div className={cn(
              "text-center transition-all duration-500 delay-200",
              animationStage >= 6 ? "opacity-100" : "opacity-0"
            )}>
              <p className="font-bold text-sm text-[#0066FF]">Gemini AI</p>
              <p className="text-xs text-muted-foreground">Intelligent Processing</p>
            </div>
          </div>

          {/* Connector 2 */}
          <div className="flex-1 relative h-2 flex items-center">
            <svg className="w-full h-8" preserveAspectRatio="none" viewBox="0 0 100 20">
              {/* Connector line background */}
              <line
                x1="0" y1="10" x2="100" y2="10"
                stroke="#D1D9E6"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
              {/* Animated connector line */}
              <line
                x1="0" y1="10" x2="100" y2="10"
                stroke="#0066FF"
                strokeWidth="3"
                strokeLinecap="round"
                className={cn(
                  "transition-all duration-700",
                  animationStage >= 4 ? "opacity-100" : "opacity-0"
                )}
                style={{
                  strokeDasharray: "100",
                  strokeDashoffset: animationStage >= 4 ? "0" : "100",
                  transition: "stroke-dashoffset 0.7s ease-out"
                }}
              />
              {/* Arrow head */}
              <polygon
                points="95,5 100,10 95,15"
                fill="#0066FF"
                className={cn(
                  "transition-all duration-300",
                  animationStage >= 4 ? "opacity-100" : "opacity-0"
                )}
                style={{ transitionDelay: "0.5s" }}
              />
            </svg>
            {/* Data flow particles */}
            {animationStage >= 4 && (
              <div className="absolute inset-0 flex items-center overflow-hidden">
                <div className="animate-flow-particle w-2 h-2 rounded-full bg-[#0066FF] opacity-60" style={{ animationDelay: '0.3s' }} />
              </div>
            )}
          </div>

          {/* Stage 3: Output Node */}
          <div
            className={cn(
              "flex flex-col items-center gap-3 transition-all duration-500",
              animationStage >= 5 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <div className={cn(
              "w-20 h-20 md:w-24 md:h-24 bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center text-emerald-600 transition-all duration-300",
              animationStage >= 5 && "shadow-[3px_3px_0_0_rgba(16,185,129,0.3)]"
            )}>
              <NodeIcon type="document" />
            </div>
            <div className={cn(
              "text-center transition-all duration-500 delay-200",
              animationStage >= 6 ? "opacity-100" : "opacity-0"
            )}>
              <p className="font-bold text-sm">Output</p>
              <p className="text-xs text-muted-foreground">AI-Generated Response</p>
            </div>
          </div>
        </div>

        {/* Process Description Cards */}
        <div className={cn(
          "mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 transition-all duration-700",
          animationStage >= 6 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        )}>
          <div className="bg-emerald-50 border border-emerald-200 p-4 text-center">
            <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wide mb-1">Step 1</p>
            <p className="text-sm text-emerald-900">Partnership inquiry arrives in your inbox</p>
          </div>
          <div className="bg-[#E6F0FF] border border-[#0066FF]/30 p-4 text-center">
            <p className="text-xs font-semibold text-[#0066FF] uppercase tracking-wide mb-1">Step 2</p>
            <p className="text-sm text-[#0052CC]">Gemini analyzes context and crafts response</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 p-4 text-center">
            <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wide mb-1">Step 3</p>
            <p className="text-sm text-emerald-900">Professional reply ready for review</p>
          </div>
        </div>

        {/* Replay button */}
        {animationStage >= 6 && (
          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setAnimationStage(0);
                setHasTriggered(false);
                setTimeout(() => {
                  setHasTriggered(true);
                  let stage = 0;
                  const interval = setInterval(() => {
                    stage++;
                    setAnimationStage(stage);
                    if (stage >= 6) {
                      clearInterval(interval);
                    }
                  }, 500);
                }, 100);
              }}
              className="text-sm text-[#0066FF] hover:text-[#0052CC] font-medium underline underline-offset-4 cursor-pointer transition-colors"
            >
              Replay animation
            </button>
          </div>
        )}
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes flow-particle {
          0% {
            transform: translateX(-10px);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.8;
          }
          100% {
            transform: translateX(calc(100% + 10px));
            opacity: 0;
          }
        }
        
        @keyframes subtle-pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.03);
          }
        }
        
        .animate-flow-particle {
          animation: flow-particle 1.5s ease-in-out infinite;
        }
        
        .animate-subtle-pulse {
          animation: subtle-pulse 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
