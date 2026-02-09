"use client";

import React from "react"

import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Check, X, Minus } from "lucide-react";

// Data types
interface ComparisonFeature {
  name: string;
  type: "bar" | "boolean" | "text";
  description?: string;
  values: {
    gemini: { value: number | boolean | string; label?: string; detail?: string };
    chatgpt: { value: number | boolean | string; label?: string; detail?: string };
    claude: { value: number | boolean | string; label?: string; detail?: string };
  };
  unit?: string;
  max?: number;
}

const comparisonData: ComparisonFeature[] = [
  {
    name: "Context Window",
    type: "bar",
    description: "Maximum tokens that can be processed in a single request",
    unit: "tokens",
    max: 1000000,
    values: {
      gemini: { value: 1000000, label: "1M", detail: "Process entire codebases or 1,500+ page documents" },
      chatgpt: { value: 400000, label: "400K", detail: "Standard extended context for most use cases" },
      claude: { value: 1000000, label: "1M", detail: "Match Gemini's context with 200K standard" },
    },
  },
  {
    name: "Native Multimodal",
    type: "boolean",
    description: "Built-in support for text, images, audio, and video",
    values: {
      gemini: { value: true, detail: "Full native support for text, image, audio & video" },
      chatgpt: { value: "limited", detail: "Image and audio support via plugins" },
      claude: { value: false, detail: "Text and image only, no audio/video" },
    },
  },
  {
    name: "Workspace Integration",
    type: "text",
    description: "Native integration with productivity suites",
    values: {
      gemini: { value: "deep", label: "Deep", detail: "Gmail, Docs, Sheets, Slides, Meet, Drive" },
      chatgpt: { value: "none", label: "None", detail: "Third-party plugins only" },
      claude: { value: "none", label: "None", detail: "Third-party integrations required" },
    },
  },
  {
    name: "Real-time Grounding",
    type: "boolean",
    description: "Access to live internet data for current information",
    values: {
      gemini: { value: true, detail: "Google Search grounding for real-time data" },
      chatgpt: { value: false, detail: "Knowledge cutoff, no live data access" },
      claude: { value: false, detail: "No internet access capability" },
    },
  },
  {
    name: "Hallucination Rate",
    type: "bar",
    description: "Percentage of factually incorrect responses (lower is better)",
    unit: "%",
    max: 10,
    values: {
      gemini: { value: 4, label: "3-5%", detail: "Average hallucination rate in benchmarks" },
      chatgpt: { value: 1.7, label: "1.7%", detail: "Lowest hallucination rate across models" },
      claude: { value: 5, label: "4-6%", detail: "Moderate hallucination rate" },
    },
  },
];

const aiProviders = [
  { key: "gemini", name: "Gemini", color: "#0066FF", bgColor: "#E6F0FF" },
  { key: "chatgpt", name: "ChatGPT", color: "#10B981", bgColor: "#D1FAE5" },
  { key: "claude", name: "Claude", color: "#F59E0B", bgColor: "#FEF3C7" },
] as const;

// Tooltip component
function Tooltip({ children, content, className }: { children: React.ReactNode; content: string; className?: string }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      className={cn("relative inline-block", className)}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className="absolute z-50 bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-[#0A1628] text-white text-xs rounded-none max-w-[200px] text-center whitespace-normal pointer-events-none border-2 border-[#0066FF]">
          {content}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-[#0A1628]" />
        </div>
      )}
    </div>
  );
}

// Animated bar component
function AnimatedBar({
  value,
  max,
  color,
  bgColor,
  label,
  detail,
  isInverted = false,
}: {
  value: number;
  max: number;
  color: string;
  bgColor: string;
  label?: string;
  detail?: string;
  isInverted?: boolean;
}) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const percentage = (value / max) * 100;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(percentage), 100);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [percentage]);

  return (
    <Tooltip content={detail || label || `${value}`}>
      <div ref={ref} className="w-full cursor-pointer group">
        <div
          className="h-8 relative border-2 transition-all duration-200 group-hover:border-[#0066FF]"
          style={{ backgroundColor: bgColor, borderColor: "#D1D9E6" }}
        >
          <div
            className="h-full transition-all duration-700 ease-out flex items-center justify-end pr-2"
            style={{
              width: `${width}%`,
              backgroundColor: color,
              opacity: isInverted ? 0.6 : 1,
            }}
          >
            {width > 20 && (
              <span className="text-white text-xs font-bold">{label}</span>
            )}
          </div>
          {width <= 20 && (
            <span
              className="absolute left-2 top-1/2 transform -translate-y-1/2 text-xs font-bold"
              style={{ color }}
            >
              {label}
            </span>
          )}
        </div>
      </div>
    </Tooltip>
  );
}

// Boolean value indicator
function BooleanIndicator({
  value,
  detail,
  color,
}: {
  value: boolean | string;
  detail?: string;
  color: string;
}) {
  const getIndicator = () => {
    if (value === true) {
      return (
        <div
          className="w-8 h-8 flex items-center justify-center border-2 transition-all duration-200 hover:scale-110"
          style={{ backgroundColor: color, borderColor: color }}
        >
          <Check className="w-5 h-5 text-white" strokeWidth={3} />
        </div>
      );
    }
    if (value === false) {
      return (
        <div className="w-8 h-8 flex items-center justify-center bg-muted border-2 border-border transition-all duration-200 hover:scale-110">
          <X className="w-5 h-5 text-muted-foreground" strokeWidth={2} />
        </div>
      );
    }
    // Limited/partial
    return (
      <div
        className="w-8 h-8 flex items-center justify-center border-2 transition-all duration-200 hover:scale-110"
        style={{ backgroundColor: `${color}30`, borderColor: color }}
      >
        <Minus className="w-5 h-5" style={{ color }} strokeWidth={3} />
      </div>
    );
  };

  return (
    <Tooltip content={detail || ""}>
      <div className="flex justify-center cursor-pointer">{getIndicator()}</div>
    </Tooltip>
  );
}

// Text value indicator
function TextIndicator({
  value,
  label,
  detail,
  color,
}: {
  value: string;
  label?: string;
  detail?: string;
  color: string;
}) {
  const getBadgeStyle = () => {
    if (value === "deep") {
      return { backgroundColor: color, borderColor: color, color: "white" };
    }
    return {
      backgroundColor: "#F0F4F8",
      borderColor: "#D1D9E6",
      color: "#5A6B7D",
    };
  };

  return (
    <Tooltip content={detail || ""}>
      <div className="flex justify-center cursor-pointer">
        <div
          className="px-3 py-1 text-xs font-bold uppercase tracking-wide border-2 transition-all duration-200 hover:scale-105"
          style={getBadgeStyle()}
        >
          {label || value}
        </div>
      </div>
    </Tooltip>
  );
}

export function CompetitiveComparisonMatrix() {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  return (
    <div className="w-full">
      {/* Header row with provider logos */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="col-span-1" />
        {aiProviders.map((provider) => (
          <div key={provider.key} className="text-center">
            <div
              className="inline-flex items-center justify-center px-4 py-2 border-2 font-bold text-sm transition-all duration-200 hover:translate-x-[-2px] hover:translate-y-[-2px]"
              style={{
                backgroundColor: provider.bgColor,
                borderColor: provider.color,
                color: provider.color,
                boxShadow: `3px 3px 0 0 ${provider.color}40`,
              }}
            >
              {provider.name}
            </div>
          </div>
        ))}
      </div>

      {/* Feature rows */}
      <div className="space-y-4">
        {comparisonData.map((feature) => (
          <div
            key={feature.name}
            className={cn(
              "border-2 border-border bg-card transition-all duration-200",
              activeFeature === feature.name && "border-[#0066FF] shadow-[4px_4px_0_0_rgba(0,102,255,0.15)]"
            )}
            onMouseEnter={() => setActiveFeature(feature.name)}
            onMouseLeave={() => setActiveFeature(null)}
          >
            {/* Feature name header */}
            <div className="px-4 py-3 bg-muted border-b-2 border-border flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm">{feature.name}</h4>
                {feature.description && (
                  <p className="text-xs text-muted-foreground mt-0.5">{feature.description}</p>
                )}
              </div>
              {feature.type === "bar" && feature.name === "Hallucination Rate" && (
                <span className="text-xs text-muted-foreground italic">Lower is better</span>
              )}
            </div>

            {/* Feature values */}
            <div className="grid grid-cols-4 gap-4 p-4 items-center">
              <div className="col-span-1 text-xs text-muted-foreground font-medium">
                {feature.type === "bar" && feature.unit && (
                  <span>
                    Max: {feature.max?.toLocaleString()} {feature.unit}
                  </span>
                )}
              </div>

              {aiProviders.map((provider) => {
                const featureValue = feature.values[provider.key];

                if (feature.type === "bar") {
                  return (
                    <div key={provider.key}>
                      <AnimatedBar
                        value={featureValue.value as number}
                        max={feature.max || 100}
                        color={provider.color}
                        bgColor={provider.bgColor}
                        label={featureValue.label}
                        detail={featureValue.detail}
                        isInverted={feature.name === "Hallucination Rate"}
                      />
                    </div>
                  );
                }

                if (feature.type === "boolean") {
                  return (
                    <div key={provider.key}>
                      <BooleanIndicator
                        value={featureValue.value as boolean | string}
                        detail={featureValue.detail}
                        color={provider.color}
                      />
                    </div>
                  );
                }

                return (
                  <div key={provider.key}>
                    <TextIndicator
                      value={featureValue.value as string}
                      label={featureValue.label}
                      detail={featureValue.detail}
                      color={provider.color}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap justify-center gap-6 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-[#0066FF] flex items-center justify-center">
            <Check className="w-3 h-3 text-white" strokeWidth={3} />
          </div>
          <span>Full Support</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-[#0066FF]/20 border-2 border-[#0066FF] flex items-center justify-center">
            <Minus className="w-3 h-3 text-[#0066FF]" strokeWidth={3} />
          </div>
          <span>Limited</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-muted border-2 border-border flex items-center justify-center">
            <X className="w-3 h-3 text-muted-foreground" strokeWidth={2} />
          </div>
          <span>Not Available</span>
        </div>
      </div>

      {/* Summary callout */}
      <div className="mt-8 border-l-4 border-[#0066FF] bg-[#E6F0FF] p-4">
        <p className="text-sm font-medium text-[#0052CC]">
          <strong>Key Insight:</strong> Gemini excels in ecosystem integration and real-time data access, 
          ChatGPT leads in reasoning accuracy with the lowest hallucination rate, and Claude matches context 
          capacity but lacks multimodal and grounding features.
        </p>
      </div>
    </div>
  );
}
