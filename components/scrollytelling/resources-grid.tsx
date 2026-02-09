"use client";

import React from "react"

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Code2,
  BookOpen,
  Users,
  Building2,
  ExternalLink,
  Sparkles,
  GraduationCap,
  Wrench,
} from "lucide-react";

interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: React.ReactNode;
  category: "getting-started" | "learning" | "community" | "enterprise";
}

const resources: Resource[] = [
  {
    id: "ai-google-dev",
    title: "Google AI for Developers",
    description: "API access, documentation, and quickstart guides for building with Gemini",
    url: "https://ai.google.dev",
    icon: <Code2 className="w-6 h-6" />,
    category: "getting-started",
  },
  {
    id: "ai-studio",
    title: "Google AI Studio",
    description: "Rapid prototyping environment for experimenting with prompts and models",
    url: "https://aistudio.google.com",
    icon: <Sparkles className="w-6 h-6" />,
    category: "learning",
  },
  {
    id: "documentation",
    title: "Gemini Documentation",
    description: "Comprehensive API reference, tutorials, and best practices",
    url: "https://ai.google.dev/gemini-api/docs",
    icon: <BookOpen className="w-6 h-6" />,
    category: "getting-started",
  },
  {
    id: "vertex-ai",
    title: "Vertex AI Platform",
    description: "Enterprise-grade ML platform for deploying and scaling AI solutions",
    url: "https://cloud.google.com/vertex-ai",
    icon: <Building2 className="w-6 h-6" />,
    category: "enterprise",
  },
  {
    id: "learning-path",
    title: "AI Learning Paths",
    description: "Structured courses and certifications for mastering Gemini capabilities",
    url: "https://cloud.google.com/learn/training",
    icon: <GraduationCap className="w-6 h-6" />,
    category: "learning",
  },
  {
    id: "community",
    title: "Cloud Community Forums",
    description: "Connect with developers, share solutions, and get expert support",
    url: "https://cloud.google.com/community",
    icon: <Users className="w-6 h-6" />,
    category: "community",
  },
  {
    id: "workspace",
    title: "Workspace with Gemini",
    description: "AI-powered productivity tools integrated into Gmail, Docs, Sheets, and Meet",
    url: "https://workspace.google.com/solutions/ai",
    icon: <Wrench className="w-6 h-6" />,
    category: "enterprise",
  },
  {
    id: "enterprise-sales",
    title: "Enterprise Solutions",
    description: "Custom deployment options and dedicated support for organizations",
    url: "https://cloud.google.com/contact",
    icon: <Building2 className="w-6 h-6" />,
    category: "enterprise",
  },
];

const categoryLabels: Record<Resource["category"], string> = {
  "getting-started": "Getting Started",
  learning: "Learning",
  community: "Community",
  enterprise: "Enterprise",
};

const categoryColors: Record<Resource["category"], string> = {
  "getting-started": "#10B981",
  learning: "#0066FF",
  community: "#8B5CF6",
  enterprise: "#F59E0B",
};

interface ResourceCardProps {
  resource: Resource;
}

function ResourceCard({ resource }: ResourceCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={cn(
          "relative bg-card border-2 p-6 h-full",
          "transition-all duration-200 ease-out",
          "hover:translate-x-[-3px] hover:translate-y-[-3px]",
          isHovered
            ? "border-[#0066FF] shadow-[5px_5px_0_0_rgba(0,102,255,0.2)]"
            : "border-border"
        )}
      >
        {/* Category indicator */}
        <div
          className="absolute top-0 right-0 w-2 h-full"
          style={{ backgroundColor: categoryColors[resource.category] }}
        />

        {/* Icon container */}
        <div
          className={cn(
            "w-14 h-14 flex items-center justify-center mb-4",
            "transition-colors duration-200",
            isHovered
              ? "bg-[#0066FF] text-white"
              : "bg-[#E6F0FF] text-[#0066FF]"
          )}
        >
          {resource.icon}
        </div>

        {/* Content */}
        <div className="pr-6">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-bold text-lg text-foreground">
              {resource.title}
            </h3>
            <ExternalLink
              className={cn(
                "w-4 h-4 transition-all duration-200",
                isHovered
                  ? "opacity-100 translate-x-0 text-[#0066FF]"
                  : "opacity-0 -translate-x-2 text-muted-foreground"
              )}
            />
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {resource.description}
          </p>
        </div>

        {/* Category badge */}
        <div className="mt-4">
          <span
            className="inline-block px-2 py-1 text-xs font-medium"
            style={{
              backgroundColor: `${categoryColors[resource.category]}15`,
              color: categoryColors[resource.category],
            }}
          >
            {categoryLabels[resource.category]}
          </span>
        </div>
      </div>
    </a>
  );
}

export function ResourcesGrid() {
  return (
    <div className="space-y-8">
      {/* Resources Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {resources.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>

      {/* CTA Button */}
      <div className="mt-12 text-center">
        <a
          href="https://ai.google.dev"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex items-center gap-3 px-10 py-5",
            "bg-[#0066FF] text-white font-bold text-lg",
            "border-4 border-[#0052CC]",
            "transition-all duration-200 cursor-pointer",
            "hover:translate-x-[-4px] hover:translate-y-[-4px]",
            "hover:shadow-[6px_6px_0_0_#0052CC]",
            "active:translate-x-0 active:translate-y-0 active:shadow-none"
          )}
        >
          <span>Start Your Free Trial</span>
          <ExternalLink className="w-5 h-5" />
        </a>
        <p className="mt-4 text-sm text-muted-foreground">
          No credit card required for free tier
        </p>
      </div>
    </div>
  );
}
