"use client";

import React from "react"

import { useState } from "react";
import { cn } from "@/lib/utils";
import { 
  FlaskConical, 
  Building2, 
  Mail, 
  Check, 
  ChevronDown,
  Code,
  Rocket,
  GraduationCap,
  Shield,
  Settings,
  Workflow,
  Users,
  FileSpreadsheet,
  Video,
  Presentation
} from "lucide-react";

interface PlatformFeature {
  text: string;
}

interface PlatformData {
  id: string;
  name: string;
  tagline: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  borderColor: string;
  features: PlatformFeature[];
  description: string;
  useCases: {
    title: string;
    description: string;
    icon: React.ReactNode;
  }[];
  bestFor: string;
}

const platformsData: PlatformData[] = [
  {
    id: "ai-studio",
    name: "Google AI Studio",
    tagline: "Rapid Prototyping & Experimentation",
    icon: <FlaskConical className="w-7 h-7" />,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    borderColor: "border-emerald-500",
    features: [
      { text: "Free access to Gemini models" },
      { text: "Visual prompt builder" },
      { text: "API key generation" },
      { text: "Code export to multiple languages" },
      { text: "System instructions testing" },
    ],
    description: "Google AI Studio provides a rapid prototyping environment for developers, students, and researchers to experiment with Gemini models and the Gemini Developer API. It's the fastest way to start building with Gemini, offering an intuitive web interface for testing prompts and generating code.",
    useCases: [
      {
        title: "Prototype New Ideas",
        description: "Quickly test concepts before committing development resources",
        icon: <Rocket className="w-5 h-5" />,
      },
      {
        title: "Learn AI Development",
        description: "Perfect for students and newcomers to understand Gemini capabilities",
        icon: <GraduationCap className="w-5 h-5" />,
      },
      {
        title: "Generate API Code",
        description: "Export working code snippets in Python, JavaScript, and more",
        icon: <Code className="w-5 h-5" />,
      },
    ],
    bestFor: "Developers, students, and researchers starting their AI journey",
  },
  {
    id: "vertex-ai",
    name: "Vertex AI",
    tagline: "Enterprise-Grade AI Platform",
    icon: <Building2 className="w-7 h-7" />,
    iconBg: "bg-[#E6F0FF]",
    iconColor: "text-[#0066FF]",
    borderColor: "border-[#0066FF]",
    features: [
      { text: "Full MLOps capabilities" },
      { text: "Custom model training & tuning" },
      { text: "Data sovereignty controls" },
      { text: "Enterprise SLAs & support" },
      { text: "Agent Builder & orchestration" },
    ],
    description: "Vertex AI is Google's enterprise-grade platform for building, customizing, and deploying AI agents and applications at scale. It offers comprehensive MLOps capabilities, enabling organizations to manage the entire machine learning lifecycle with enterprise security and governance.",
    useCases: [
      {
        title: "Production Deployment",
        description: "Scale AI applications with enterprise-grade infrastructure",
        icon: <Shield className="w-5 h-5" />,
      },
      {
        title: "Custom Model Training",
        description: "Fine-tune models on proprietary data with full control",
        icon: <Settings className="w-5 h-5" />,
      },
      {
        title: "AI Agent Orchestration",
        description: "Build complex multi-agent systems with Agent Builder",
        icon: <Workflow className="w-5 h-5" />,
      },
    ],
    bestFor: "Enterprise teams requiring scalability, security, and customization",
  },
  {
    id: "workspace",
    name: "Google Workspace with Gemini",
    tagline: "AI-Powered Productivity Suite",
    icon: <Mail className="w-7 h-7" />,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    borderColor: "border-amber-500",
    features: [
      { text: "Gemini in Gmail, Docs, Sheets" },
      { text: "AI meeting notes in Meet" },
      { text: "Image generation in Slides" },
      { text: "Data analysis assistance" },
      { text: "Workspace Studio automation" },
    ],
    description: "Google Workspace with Gemini brings AI-powered assistance directly into the tools you use every day. From drafting emails to analyzing spreadsheets, Gemini seamlessly integrates into Gmail, Docs, Slides, Sheets, and Meet to enhance productivity without changing your workflow.",
    useCases: [
      {
        title: "Team Collaboration",
        description: "AI-assisted document creation and editing across teams",
        icon: <Users className="w-5 h-5" />,
      },
      {
        title: "Data Analysis",
        description: "Generate insights and formulas in Sheets automatically",
        icon: <FileSpreadsheet className="w-5 h-5" />,
      },
      {
        title: "Meeting Intelligence",
        description: "Auto-transcription, summaries, and action items from Meet",
        icon: <Video className="w-5 h-5" />,
      },
    ],
    bestFor: "Teams seeking seamless AI integration into daily workflows",
  },
];

function PlatformCard({ platform }: { platform: PlatformData }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className={cn(
        "bg-card border-2 transition-all duration-300 flex flex-col",
        platform.borderColor,
        "hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_rgba(0,102,255,0.15)]",
        isExpanded && "shadow-[4px_4px_0_0_rgba(0,102,255,0.15)]"
      )}
    >
      {/* Card Header */}
      <div className="p-6 md:p-8">
        {/* Icon and Title */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className={cn(
              "w-14 h-14 flex items-center justify-center flex-shrink-0",
              platform.iconBg,
              platform.iconColor
            )}
          >
            {platform.icon}
          </div>
          <div>
            <h4 className="font-bold text-lg md:text-xl">{platform.name}</h4>
            <p className="text-sm text-muted-foreground">{platform.tagline}</p>
          </div>
        </div>

        {/* Features List */}
        <ul className="space-y-2.5 mb-6">
          {platform.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <div className={cn("w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5", platform.iconColor)}>
                <Check className="w-4 h-4" strokeWidth={3} />
              </div>
              <span className="text-sm text-foreground">{feature.text}</span>
            </li>
          ))}
        </ul>

        {/* Learn More Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={cn(
            "w-full py-3 px-4 border-2 font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer",
            platform.borderColor,
            "hover:bg-muted",
            isExpanded && "bg-muted"
          )}
        >
          <span>{isExpanded ? "Show Less" : "Learn More"}</span>
          <ChevronDown
            className={cn(
              "w-4 h-4 transition-transform duration-300",
              isExpanded && "rotate-180"
            )}
          />
        </button>
      </div>

      {/* Expanded Content */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          isExpanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-6 md:px-8 pb-6 md:pb-8 border-t-2 border-border pt-6">
          {/* Description */}
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            {platform.description}
          </p>

          {/* Use Cases */}
          <div className="space-y-4">
            <h5 className="font-bold text-sm uppercase tracking-wide text-muted-foreground">
              Key Use Cases
            </h5>
            <div className="space-y-3">
              {platform.useCases.map((useCase, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-muted/50 border border-border"
                >
                  <div className={cn("w-8 h-8 flex items-center justify-center flex-shrink-0", platform.iconBg, platform.iconColor)}>
                    {useCase.icon}
                  </div>
                  <div>
                    <h6 className="font-semibold text-sm">{useCase.title}</h6>
                    <p className="text-xs text-muted-foreground">{useCase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Best For Badge */}
          <div className="mt-6 pt-4 border-t border-border">
            <div className="flex items-center gap-2">
              <Presentation className={cn("w-4 h-4", platform.iconColor)} />
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Best For:
              </span>
            </div>
            <p className="text-sm font-medium mt-1">{platform.bestFor}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PlatformComparisonCards() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {platformsData.map((platform) => (
        <PlatformCard key={platform.id} platform={platform} />
      ))}
    </div>
  );
}
