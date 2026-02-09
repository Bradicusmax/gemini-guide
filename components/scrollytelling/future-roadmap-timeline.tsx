"use client";

import React from "react"

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { 
  Sparkles, 
  ShoppingCart, 
  Wrench, 
  Brain, 
  Globe, 
  Shield,
  X,
  ChevronRight
} from "lucide-react";

interface Milestone {
  id: string;
  quarter: string;
  year: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: React.ReactNode;
  features: string[];
  impact: string;
}

const roadmapData: Milestone[] = [
  {
    id: "gemini-3",
    quarter: "Q1",
    year: "2026",
    title: "Gemini 3",
    shortDescription: "Enhanced multimodal reasoning with extended context windows",
    fullDescription: "The next evolution of Google's flagship model brings unprecedented capabilities in understanding and generating across modalities. Gemini 3 represents a quantum leap in AI reasoning, enabling complex multi-step analysis that was previously impossible.",
    icon: <Brain className="w-6 h-6" />,
    features: [
      "Extended context window beyond 2M tokens",
      "Native video understanding and generation",
      "Real-time multimodal reasoning",
      "Enhanced chain-of-thought capabilities"
    ],
    impact: "Expected to reduce complex analysis time by 70% for enterprise workflows"
  },
  {
    id: "universal-commerce",
    quarter: "Q2",
    year: "2026",
    title: "Universal Commerce Protocol",
    shortDescription: "AI-powered shopping experiences with seamless checkout integration",
    fullDescription: "A revolutionary protocol enabling AI agents to understand products, compare options, and complete transactions across any platform. This transforms how consumers discover and purchase products online.",
    icon: <ShoppingCart className="w-6 h-6" />,
    features: [
      "Cross-platform product discovery",
      "Intelligent price comparison",
      "Secure AI-mediated transactions",
      "Personalized shopping recommendations"
    ],
    impact: "Projected to increase e-commerce conversion rates by 40%"
  },
  {
    id: "agent-builder",
    quarter: "Q2",
    year: "2026",
    title: "Agent Builder & Designer",
    shortDescription: "No-code tools for creating custom AI agents",
    fullDescription: "Democratizing AI agent creation with intuitive visual tools that require no programming knowledge. Build sophisticated workflows that automate complex business processes with simple drag-and-drop interfaces.",
    icon: <Wrench className="w-6 h-6" />,
    features: [
      "Visual workflow designer",
      "Pre-built agent templates",
      "Custom tool integration",
      "One-click deployment"
    ],
    impact: "Enabling 10x more businesses to leverage AI automation"
  },
  {
    id: "workspace-ai",
    quarter: "Q3",
    year: "2026",
    title: "Workspace AI Orchestration",
    shortDescription: "Unified AI assistant across all Google Workspace apps",
    fullDescription: "A centralized AI brain that understands your work context across Gmail, Docs, Sheets, Meet, and more. Proactively suggests actions, automates routine tasks, and connects insights across applications.",
    icon: <Sparkles className="w-6 h-6" />,
    features: [
      "Cross-app context awareness",
      "Proactive task suggestions",
      "Unified conversation history",
      "Team collaboration AI"
    ],
    impact: "Estimated to save 15+ hours per employee monthly"
  },
  {
    id: "global-expansion",
    quarter: "Q3",
    year: "2026",
    title: "Global Language Expansion",
    shortDescription: "Native support for 150+ languages with cultural context",
    fullDescription: "Breaking language barriers with native-quality understanding and generation in over 150 languages, including nuanced cultural context, idioms, and regional variations that make AI truly global.",
    icon: <Globe className="w-6 h-6" />,
    features: [
      "150+ native language support",
      "Cultural context awareness",
      "Real-time translation in Meet",
      "Multilingual document workflows"
    ],
    impact: "Opening AI capabilities to 95% of the global population"
  },
  {
    id: "enterprise-security",
    quarter: "Q4",
    year: "2026",
    title: "Enterprise Security Suite",
    shortDescription: "Advanced data protection and compliance frameworks",
    fullDescription: "Comprehensive security infrastructure designed for regulated industries. Features include on-premises deployment options, advanced encryption, and compliance certifications for healthcare, finance, and government sectors.",
    icon: <Shield className="w-6 h-6" />,
    features: [
      "On-premises deployment options",
      "HIPAA & SOC2 compliance",
      "Advanced data encryption",
      "Audit logging and controls"
    ],
    impact: "Enabling AI adoption in previously restricted industries"
  }
];

function TimelineNode({ 
  milestone, 
  index, 
  isVisible, 
  isExpanded, 
  onToggle 
}: { 
  milestone: Milestone; 
  index: number; 
  isVisible: boolean;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const isLeft = index % 2 === 0;
  
  return (
    <div 
      className={cn(
        "relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-8 items-start transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Left side content (or empty on mobile) */}
      <div className={cn(
        "hidden md:block",
        !isLeft && "order-3"
      )}>
        {isLeft && (
          <TimelineCard 
            milestone={milestone} 
            isExpanded={isExpanded}
            onToggle={onToggle}
            side="left"
          />
        )}
      </div>

      {/* Center node */}
      <div className="flex flex-col items-center relative z-10">
        <div className="text-xs font-bold text-[#0066FF] bg-[#E6F0FF] px-3 py-1 mb-3">
          {milestone.quarter} {milestone.year}
        </div>
        <button
          onClick={onToggle}
          className={cn(
            "w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer",
            "border-4 border-white shadow-lg",
            isExpanded 
              ? "bg-[#0052CC] text-white scale-110" 
              : "bg-[#0066FF] text-white hover:scale-105 hover:bg-[#0052CC]"
          )}
          aria-expanded={isExpanded}
          aria-label={`View details for ${milestone.title}`}
        >
          {milestone.icon}
        </button>
      </div>

      {/* Right side content (or empty on mobile) */}
      <div className={cn(
        "hidden md:block",
        isLeft && "order-3"
      )}>
        {!isLeft && (
          <TimelineCard 
            milestone={milestone} 
            isExpanded={isExpanded}
            onToggle={onToggle}
            side="right"
          />
        )}
      </div>

      {/* Mobile card (always below node) */}
      <div className="md:hidden col-span-full mt-4">
        <TimelineCard 
          milestone={milestone} 
          isExpanded={isExpanded}
          onToggle={onToggle}
          side="center"
        />
      </div>
    </div>
  );
}

function TimelineCard({ 
  milestone, 
  isExpanded, 
  onToggle,
  side 
}: { 
  milestone: Milestone; 
  isExpanded: boolean;
  onToggle: () => void;
  side: "left" | "right" | "center";
}) {
  return (
    <div 
      className={cn(
        "bg-white border-2 border-border transition-all duration-300",
        "hover:border-[#0066FF] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_0_rgba(0,102,255,0.15)]",
        side === "left" && "text-right",
        side === "right" && "text-left",
        side === "center" && "text-left"
      )}
    >
      {/* Header - always visible */}
      <button
        onClick={onToggle}
        className="w-full p-5 text-left cursor-pointer"
        aria-expanded={isExpanded}
      >
        <div className={cn(
          "flex items-center gap-3 mb-2",
          side === "left" && "flex-row-reverse"
        )}>
          <h4 className="font-bold text-lg">{milestone.title}</h4>
          <ChevronRight 
            className={cn(
              "w-5 h-5 text-[#0066FF] transition-transform duration-300 flex-shrink-0",
              isExpanded && "rotate-90",
              side === "left" && "rotate-180",
              side === "left" && isExpanded && "rotate-[-90deg]"
            )} 
          />
        </div>
        <p className="text-sm text-muted-foreground">
          {milestone.shortDescription}
        </p>
      </button>

      {/* Expanded content */}
      <div 
        className={cn(
          "overflow-hidden transition-all duration-300",
          isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-5 pb-5 border-t border-border pt-4">
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
            {milestone.fullDescription}
          </p>
          
          <div className="mb-4">
            <h5 className={cn(
              "text-xs font-bold uppercase tracking-wider text-[#0066FF] mb-2",
              side === "left" && "text-right"
            )}>
              Key Features
            </h5>
            <ul className={cn(
              "space-y-1",
              side === "left" && "text-right"
            )}>
              {milestone.features.map((feature, i) => (
                <li key={i} className={cn(
                  "text-sm text-muted-foreground flex items-center gap-2",
                  side === "left" && "flex-row-reverse"
                )}>
                  <span className="w-1.5 h-1.5 bg-[#0066FF] rounded-full flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          
          <div className={cn(
            "bg-[#E6F0FF] p-3 border-l-4 border-[#0066FF]",
            side === "left" && "border-l-0 border-r-4"
          )}>
            <p className="text-xs font-medium text-[#0052CC]">
              {milestone.impact}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ParallaxShape({ 
  className, 
  scrollProgress 
}: { 
  className?: string;
  scrollProgress: number;
}) {
  return (
    <div 
      className={cn(
        "absolute pointer-events-none",
        className
      )}
      style={{
        transform: `translateY(${scrollProgress * 50}px)`,
        transition: "transform 0.1s ease-out"
      }}
    />
  );
}

export function FutureRoadmapTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleNodes, setVisibleNodes] = useState<Set<number>>(new Set());
  const [expandedNode, setExpandedNode] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress for parallax
      const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight + rect.height)));
      setScrollProgress(progress);
      
      // Calculate line progress
      const lineStart = rect.top;
      const lineEnd = rect.bottom;
      const viewportCenter = windowHeight * 0.6;
      const lineProgressValue = Math.max(0, Math.min(1, (viewportCenter - lineStart) / (lineEnd - lineStart)));
      setLineProgress(lineProgressValue);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            setVisibleNodes(prev => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.4, rootMargin: "-10% 0px" }
    );

    const nodes = container.querySelectorAll("[data-index]");
    nodes.forEach(node => observer.observe(node));

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleToggle = (id: string) => {
    setExpandedNode(prev => prev === id ? null : id);
  };

  return (
    <div ref={containerRef} className="relative py-8 overflow-hidden">
      {/* Parallax background shapes */}
      <ParallaxShape 
        className="top-[10%] left-[5%] w-32 h-32 bg-[#E6F0FF] opacity-40 rotate-12"
        scrollProgress={scrollProgress}
      />
      <ParallaxShape 
        className="top-[30%] right-[8%] w-24 h-24 bg-[#0066FF] opacity-10 -rotate-6"
        scrollProgress={scrollProgress * 0.7}
      />
      <ParallaxShape 
        className="top-[50%] left-[3%] w-16 h-16 bg-[#3385FF] opacity-15 rotate-45"
        scrollProgress={scrollProgress * 1.3}
      />
      <ParallaxShape 
        className="top-[70%] right-[5%] w-20 h-20 bg-[#E6F0FF] opacity-30 -rotate-12"
        scrollProgress={scrollProgress * 0.5}
      />
      <ParallaxShape 
        className="bottom-[15%] left-[10%] w-28 h-28 bg-[#0066FF] opacity-5 rotate-6"
        scrollProgress={scrollProgress * 0.9}
      />

      {/* Central timeline line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 hidden md:block">
        {/* Background line */}
        <div className="absolute inset-0 bg-[#E6F0FF]" />
        {/* Animated gradient line */}
        <div 
          className="absolute top-0 left-0 right-0 bg-gradient-to-b from-[#0066FF] via-[#3385FF] to-[#66A3FF]"
          style={{ 
            height: `${lineProgress * 100}%`,
            transition: "height 0.3s ease-out"
          }}
        />
      </div>

      {/* Mobile line */}
      <div className="absolute left-7 top-0 bottom-0 w-1 md:hidden">
        <div className="absolute inset-0 bg-[#E6F0FF]" />
        <div 
          className="absolute top-0 left-0 right-0 bg-gradient-to-b from-[#0066FF] via-[#3385FF] to-[#66A3FF]"
          style={{ 
            height: `${lineProgress * 100}%`,
            transition: "height 0.3s ease-out"
          }}
        />
      </div>

      {/* Timeline nodes */}
      <div className="relative z-10 space-y-12 md:space-y-16">
        {roadmapData.map((milestone, index) => (
          <div key={milestone.id} data-index={index}>
            <TimelineNode 
              milestone={milestone}
              index={index}
              isVisible={visibleNodes.has(index)}
              isExpanded={expandedNode === milestone.id}
              onToggle={() => handleToggle(milestone.id)}
            />
          </div>
        ))}
      </div>

      {/* End marker */}
      <div className="flex justify-center mt-12">
        <div 
          className={cn(
            "flex flex-col items-center transition-all duration-700",
            lineProgress > 0.9 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <div className="w-8 h-8 bg-gradient-to-br from-[#0066FF] to-[#3385FF] rounded-full flex items-center justify-center shadow-lg">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <p className="mt-3 text-sm font-medium text-muted-foreground">
            And beyond...
          </p>
        </div>
      </div>
    </div>
  );
}
