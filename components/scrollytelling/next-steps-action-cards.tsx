"use client";

import React from "react"

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Briefcase, BarChart3, Palette, ChevronDown, Check } from "lucide-react";

interface ChecklistItem {
  id: string;
  text: string;
  subtext?: string;
}

interface RoleCard {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  color: "entrepreneur" | "executive" | "creative";
  items: ChecklistItem[];
}

const roleData: RoleCard[] = [
  {
    id: "entrepreneurs",
    title: "Entrepreneurs",
    subtitle: "Building & Scaling",
    icon: <Briefcase className="w-7 h-7" />,
    color: "entrepreneur",
    items: [
      {
        id: "e1",
        text: "Start with the free tier",
        subtext: "Automate market research and product descriptions",
      },
      {
        id: "e2",
        text: "Upgrade to Workspace Standard ($14/month)",
        subtext: "When hiring first team members",
      },
      {
        id: "e3",
        text: "Implement Gemini API",
        subtext: "For customer-facing features at scale",
      },
    ],
  },
  {
    id: "executives",
    title: "Executives",
    subtitle: "Strategic Leadership",
    icon: <BarChart3 className="w-7 h-7" />,
    color: "executive",
    items: [
      {
        id: "x1",
        text: "Pilot Workspace Plus ($22/user)",
        subtext: "With leadership team for 90 days",
      },
      {
        id: "x2",
        text: "Measure time savings",
        subtext: "In meetings, emails, and strategic analysis",
      },
      {
        id: "x3",
        text: "Evaluate Vertex AI",
        subtext: "For enterprise deployment with data sovereignty",
      },
    ],
  },
  {
    id: "creatives",
    title: "Creatives",
    subtitle: "Amplifying Innovation",
    icon: <Palette className="w-7 h-7" />,
    color: "creative",
    items: [
      {
        id: "c1",
        text: "Explore multimodal generation",
        subtext: "With free Gemini app",
      },
      {
        id: "c2",
        text: "Leverage Workspace integration",
        subtext: "For content workflows and collaboration",
      },
      {
        id: "c3",
        text: "Build custom creative agents",
        subtext: "Using Agent Builder when available",
      },
    ],
  },
];

function AnimatedCheckbox({
  checked,
  onChange,
  color,
}: {
  checked: boolean;
  onChange: () => void;
  color: "entrepreneur" | "executive" | "creative";
}) {
  const colorStyles = {
    entrepreneur: {
      border: "border-emerald-400",
      bg: "bg-emerald-500",
      ring: "ring-emerald-200",
    },
    executive: {
      border: "border-violet-400",
      bg: "bg-violet-500",
      ring: "ring-violet-200",
    },
    creative: {
      border: "border-amber-400",
      bg: "bg-amber-500",
      ring: "ring-amber-200",
    },
  };

  return (
    <button
      type="button"
      onClick={onChange}
      className={cn(
        "relative w-6 h-6 flex-shrink-0 border-2 transition-all duration-300 cursor-pointer",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        colorStyles[color].ring,
        checked
          ? cn(colorStyles[color].bg, "border-transparent")
          : cn("bg-white", colorStyles[color].border)
      )}
      aria-checked={checked}
      role="checkbox"
    >
      <span
        className={cn(
          "absolute inset-0 flex items-center justify-center transition-all duration-300",
          checked ? "scale-100 opacity-100" : "scale-0 opacity-0"
        )}
      >
        <Check className="w-4 h-4 text-white stroke-[3]" />
      </span>
      {/* Ripple effect on check */}
      <span
        className={cn(
          "absolute inset-0 rounded-sm transition-transform duration-500",
          colorStyles[color].bg,
          "opacity-0",
          checked && "animate-ping-once"
        )}
      />
    </button>
  );
}

function ChecklistItemRow({
  item,
  color,
  checked,
  onToggle,
}: {
  item: ChecklistItem;
  color: "entrepreneur" | "executive" | "creative";
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-4 p-4 transition-all duration-300 border-b border-border/50 last:border-b-0",
        "hover:bg-muted/30",
        checked && "bg-muted/20"
      )}
    >
      <div className="pt-0.5">
        <AnimatedCheckbox checked={checked} onChange={onToggle} color={color} />
      </div>
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "font-semibold text-foreground transition-all duration-300",
            checked && "line-through text-muted-foreground"
          )}
        >
          {item.text}
        </p>
        {item.subtext && (
          <p
            className={cn(
              "text-sm text-muted-foreground mt-1 transition-opacity duration-300",
              checked && "opacity-50"
            )}
          >
            {item.subtext}
          </p>
        )}
      </div>
    </div>
  );
}

function ActionCard({ card }: { card: RoleCard }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const colorStyles = {
    entrepreneur: {
      iconBg: "bg-emerald-100",
      iconText: "text-emerald-600",
      border: "border-emerald-500",
      headerBg: "bg-emerald-50",
      accent: "bg-emerald-500",
      hoverShadow: "hover:shadow-[6px_6px_0_0_rgba(16,185,129,0.25)]",
      expandedShadow: "shadow-[4px_4px_0_0_rgba(16,185,129,0.25)]",
    },
    executive: {
      iconBg: "bg-violet-100",
      iconText: "text-violet-600",
      border: "border-violet-500",
      headerBg: "bg-violet-50",
      accent: "bg-violet-500",
      hoverShadow: "hover:shadow-[6px_6px_0_0_rgba(139,92,246,0.25)]",
      expandedShadow: "shadow-[4px_4px_0_0_rgba(139,92,246,0.25)]",
    },
    creative: {
      iconBg: "bg-amber-100",
      iconText: "text-amber-600",
      border: "border-amber-500",
      headerBg: "bg-amber-50",
      accent: "bg-amber-500",
      hoverShadow: "hover:shadow-[6px_6px_0_0_rgba(245,158,11,0.25)]",
      expandedShadow: "shadow-[4px_4px_0_0_rgba(245,158,11,0.25)]",
    },
  };

  const styles = colorStyles[card.color];
  const completedCount = checkedItems.size;
  const totalCount = card.items.length;
  const progress = (completedCount / totalCount) * 100;

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div
      className={cn(
        "bg-card border-2 transition-all duration-300",
        styles.border,
        isExpanded
          ? cn("translate-x-[-2px] translate-y-[-2px]", styles.expandedShadow)
          : styles.hoverShadow
      )}
    >
      {/* Card Header - Clickable */}
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          "w-full flex items-center gap-4 p-6 cursor-pointer text-left",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0066FF]",
          styles.headerBg
        )}
        aria-expanded={isExpanded}
      >
        {/* Icon */}
        <div
          className={cn(
            "w-14 h-14 flex-shrink-0 flex items-center justify-center transition-transform duration-300",
            styles.iconBg,
            styles.iconText,
            isExpanded && "scale-110"
          )}
        >
          {card.icon}
        </div>

        {/* Title & Progress */}
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-foreground">{card.title}</h3>
          <p className="text-sm text-muted-foreground">{card.subtitle}</p>
          
          {/* Progress indicator */}
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-muted overflow-hidden">
              <div
                className={cn("h-full transition-all duration-500 ease-out", styles.accent)}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              {completedCount}/{totalCount}
            </span>
          </div>
        </div>

        {/* Expand Icon */}
        <div
          className={cn(
            "w-8 h-8 flex items-center justify-center transition-transform duration-300",
            isExpanded && "rotate-180"
          )}
        >
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </div>
      </button>

      {/* Expandable Content */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="border-t-2 border-border/50">
          {card.items.map((item) => (
            <ChecklistItemRow
              key={item.id}
              item={item}
              color={card.color}
              checked={checkedItems.has(item.id)}
              onToggle={() => toggleItem(item.id)}
            />
          ))}
        </div>

        {/* Completion message */}
        <div
          className={cn(
            "px-6 py-4 text-center transition-all duration-300",
            completedCount === totalCount
              ? "bg-gradient-to-r from-emerald-50 to-emerald-100 border-t-2 border-emerald-200"
              : "hidden"
          )}
        >
          <p className="text-emerald-700 font-semibold flex items-center justify-center gap-2">
            <Check className="w-5 h-5" />
            All steps completed! You&apos;re ready to go.
          </p>
        </div>
      </div>
    </div>
  );
}

export function NextStepsActionCards() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {roleData.map((card) => (
        <ActionCard key={card.id} card={card} />
      ))}
    </div>
  );
}
