"use client";

import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { 
  ChevronUp, 
  ChevronDown, 
  ChevronsUpDown,
  Zap,
  Brain,
  Code,
  ImageIcon,
  FileText,
  Sparkles,
  Calendar,
  Layers
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// Model data based on the report content
const modelData = [
  {
    id: "gemini-15-pro",
    name: "Gemini 1.5 Pro",
    releaseDate: "February 2024",
    contextWindow: "1M tokens",
    contextTokens: 1000000,
    parameters: "~540B (MoE)",
    keyStrengths: [
      "Long-context understanding",
      "Document analysis",
      "Codebase comprehension",
      "Multimedia processing"
    ],
    bestFor: "Analyzing extensive documents, codebases, and videos",
    icon: ImageIcon,
    color: "#10B981",
  },
  {
    id: "gemini-20",
    name: "Gemini 2.0",
    releaseDate: "December 2024",
    contextWindow: "1M tokens",
    contextTokens: 1000000,
    parameters: "~540B (MoE)",
    keyStrengths: [
      "Agentic capabilities",
      "Native image/audio output",
      "Enhanced tool use",
      "Multimodal reasoning"
    ],
    bestFor: "Building AI agents with multi-step task execution",
    icon: Zap,
    color: "#0066FF",
  },
  {
    id: "gemini-25-pro",
    name: "Gemini 2.5 Pro",
    releaseDate: "March 2025",
    contextWindow: "1M tokens",
    contextTokens: 1000000,
    parameters: "~540B+ (MoE)",
    keyStrengths: [
      "State-of-the-art reasoning",
      "Advanced coding",
      "Multimodal understanding",
      "Complex problem solving"
    ],
    bestFor: "Complex reasoning tasks and cutting-edge applications",
    icon: Brain,
    color: "#8B5CF6",
  },
];

type SortKey = "name" | "contextTokens" | "releaseDate";
type SortDirection = "asc" | "desc" | null;

interface SortState {
  key: SortKey;
  direction: SortDirection;
}

export function ModelComparisonTable() {
  const [showTechnicalSpecs, setShowTechnicalSpecs] = useState(false);
  const [sortState, setSortState] = useState<SortState>({ key: "name", direction: null });
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const handleSort = (key: SortKey) => {
    setSortState((prev) => {
      if (prev.key === key) {
        const nextDirection: SortDirection = 
          prev.direction === null ? "asc" : 
          prev.direction === "asc" ? "desc" : null;
        return { key, direction: nextDirection };
      }
      return { key, direction: "asc" };
    });
  };

  const sortedData = useMemo(() => {
    if (sortState.direction === null) return modelData;
    
    return [...modelData].sort((a, b) => {
      let comparison = 0;
      
      switch (sortState.key) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "contextTokens":
          comparison = a.contextTokens - b.contextTokens;
          break;
        case "releaseDate":
          comparison = new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime();
          break;
      }
      
      return sortState.direction === "asc" ? comparison : -comparison;
    });
  }, [sortState]);

  const SortIcon = ({ columnKey }: { columnKey: SortKey }) => {
    if (sortState.key !== columnKey || sortState.direction === null) {
      return <ChevronsUpDown className="w-4 h-4 opacity-50" />;
    }
    return sortState.direction === "asc" ? 
      <ChevronUp className="w-4 h-4" /> : 
      <ChevronDown className="w-4 h-4" />;
  };

  const StrengthBadge = ({ strength, color }: { strength: string; color: string }) => {
    const getIcon = () => {
      if (strength.toLowerCase().includes("code") || strength.toLowerCase().includes("coding")) return <Code className="w-3 h-3" />;
      if (strength.toLowerCase().includes("image") || strength.toLowerCase().includes("multimodal")) return <ImageIcon className="w-3 h-3" />;
      if (strength.toLowerCase().includes("reason") || strength.toLowerCase().includes("understanding")) return <Brain className="w-3 h-3" />;
      if (strength.toLowerCase().includes("agent") || strength.toLowerCase().includes("tool")) return <Zap className="w-3 h-3" />;
      if (strength.toLowerCase().includes("document") || strength.toLowerCase().includes("context")) return <FileText className="w-3 h-3" />;
      return <Sparkles className="w-3 h-3" />;
    };

    return (
      <TooltipProvider>
        <Tooltip delayDuration={200}>
          <TooltipTrigger asChild>
            <span
              className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-[#E6F0FF] text-[#0052CC] border border-[#0066FF]/20 cursor-default transition-all duration-200 hover:bg-[#0066FF] hover:text-white hover:border-[#0066FF]"
              style={{ 
                borderLeftWidth: "3px",
                borderLeftColor: color 
              }}
            >
              {getIcon()}
              <span className="hidden sm:inline">{strength}</span>
              <span className="sm:hidden">{strength.split(" ")[0]}</span>
            </span>
          </TooltipTrigger>
          <TooltipContent 
            side="top" 
            className="bg-[#0A1628] text-white border-none px-3 py-2 text-sm max-w-xs"
          >
            {strength}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  };

  return (
    <div className="space-y-4">
      {/* Toggle for technical specs */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Click on column headers to sort
        </p>
        <label className="flex items-center gap-3 cursor-pointer select-none group">
          <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
            Technical Specs
          </span>
          <button
            role="switch"
            aria-checked={showTechnicalSpecs}
            onClick={() => setShowTechnicalSpecs(!showTechnicalSpecs)}
            className={cn(
              "relative inline-flex h-6 w-11 items-center rounded-none border-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2",
              showTechnicalSpecs 
                ? "bg-[#0066FF] border-[#0066FF]" 
                : "bg-muted border-border hover:border-[#0066FF]/50"
            )}
          >
            <span
              className={cn(
                "pointer-events-none inline-block h-4 w-4 transform bg-white shadow-sm transition-transform duration-200",
                showTechnicalSpecs ? "translate-x-5" : "translate-x-1"
              )}
            />
          </button>
        </label>
      </div>

      {/* Table container */}
      <div className="border-2 border-border bg-white overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#0066FF] text-white">
                <th 
                  className="text-left p-4 font-bold cursor-pointer select-none transition-colors hover:bg-[#0052CC]"
                  onClick={() => handleSort("name")}
                >
                  <span className="inline-flex items-center gap-2">
                    Model
                    <SortIcon columnKey="name" />
                  </span>
                </th>
                <th 
                  className="text-left p-4 font-bold cursor-pointer select-none transition-colors hover:bg-[#0052CC]"
                  onClick={() => handleSort("contextTokens")}
                >
                  <span className="inline-flex items-center gap-2">
                    Context Window
                    <SortIcon columnKey="contextTokens" />
                  </span>
                </th>
                <th className="text-left p-4 font-bold">
                  Key Strengths
                </th>
                {showTechnicalSpecs && (
                  <>
                    <th 
                      className="text-left p-4 font-bold cursor-pointer select-none transition-colors hover:bg-[#0052CC]"
                      onClick={() => handleSort("releaseDate")}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Release
                        <SortIcon columnKey="releaseDate" />
                      </span>
                    </th>
                    <th className="text-left p-4 font-bold">
                      <span className="inline-flex items-center gap-2">
                        <Layers className="w-4 h-4" />
                        Parameters
                      </span>
                    </th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {sortedData.map((model, index) => {
                const Icon = model.icon;
                return (
                  <tr
                    key={model.id}
                    className={cn(
                      "border-t-2 border-border transition-all duration-200 cursor-pointer",
                      index % 2 === 0 ? "bg-white" : "bg-muted/30",
                      hoveredRow === model.id && "bg-[#E6F0FF] translate-x-1"
                    )}
                    onMouseEnter={() => setHoveredRow(model.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    onClick={() => setExpandedRow(expandedRow === model.id ? null : model.id)}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 flex items-center justify-center transition-transform duration-200"
                          style={{ 
                            backgroundColor: `${model.color}15`,
                            color: model.color,
                            transform: hoveredRow === model.id ? "scale(1.1)" : "scale(1)"
                          }}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-bold text-foreground">{model.name}</span>
                          {expandedRow === model.id && (
                            <p className="text-xs text-muted-foreground mt-1 animate-in fade-in slide-in-from-top-1 duration-200">
                              {model.bestFor}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-[#0066FF]">{model.contextWindow}</span>
                        <span className="text-xs text-muted-foreground">
                          ~{(model.contextTokens / 1000).toLocaleString()}K tokens
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1.5">
                        {model.keyStrengths.slice(0, expandedRow === model.id ? undefined : 2).map((strength) => (
                          <StrengthBadge key={strength} strength={strength} color={model.color} />
                        ))}
                        {!expandedRow && model.keyStrengths.length > 2 && (
                          <span className="inline-flex items-center px-2 py-1 text-xs text-muted-foreground">
                            +{model.keyStrengths.length - 2} more
                          </span>
                        )}
                      </div>
                    </td>
                    {showTechnicalSpecs && (
                      <>
                        <td className="p-4">
                          <span className="text-sm">{model.releaseDate}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-sm font-mono text-muted-foreground">{model.parameters}</span>
                        </td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y-2 divide-border">
          {sortedData.map((model) => {
            const Icon = model.icon;
            const isExpanded = expandedRow === model.id;
            
            return (
              <div 
                key={model.id}
                className={cn(
                  "p-4 transition-all duration-200 cursor-pointer",
                  isExpanded && "bg-[#E6F0FF]"
                )}
                onClick={() => setExpandedRow(isExpanded ? null : model.id)}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 flex items-center justify-center"
                      style={{ 
                        backgroundColor: `${model.color}15`,
                        color: model.color 
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-foreground">{model.name}</span>
                      <p className="text-sm text-[#0066FF] font-semibold">{model.contextWindow}</p>
                    </div>
                  </div>
                  <ChevronDown 
                    className={cn(
                      "w-5 h-5 text-muted-foreground transition-transform duration-200",
                      isExpanded && "rotate-180"
                    )}
                  />
                </div>

                {/* Strengths */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {model.keyStrengths.slice(0, isExpanded ? undefined : 2).map((strength) => (
                    <StrengthBadge key={strength} strength={strength} color={model.color} />
                  ))}
                  {!isExpanded && model.keyStrengths.length > 2 && (
                    <span className="inline-flex items-center px-2 py-1 text-xs text-muted-foreground">
                      +{model.keyStrengths.length - 2} more
                    </span>
                  )}
                </div>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-border animate-in fade-in slide-in-from-top-1 duration-200">
                    <p className="text-sm text-muted-foreground mb-3">
                      <span className="font-medium text-foreground">Best for:</span> {model.bestFor}
                    </p>
                    {showTechnicalSpecs && (
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-muted-foreground block text-xs">Release Date</span>
                          <span className="font-medium">{model.releaseDate}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground block text-xs">Parameters</span>
                          <span className="font-mono text-xs">{model.parameters}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Context window visualization */}
      <div className="bg-muted/50 border-2 border-border p-4">
        <p className="text-sm font-medium mb-3 flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#0066FF]" />
          Context Window Comparison
        </p>
        <div className="space-y-3">
          {sortedData.map((model) => {
            const Icon = model.icon;
            const percentage = (model.contextTokens / 1000000) * 100;
            
            return (
              <div key={model.id} className="group">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="font-medium flex items-center gap-2">
                    <Icon className="w-4 h-4" style={{ color: model.color }} />
                    {model.name}
                  </span>
                  <span className="text-muted-foreground">{model.contextWindow}</span>
                </div>
                <div className="h-3 bg-white border border-border overflow-hidden">
                  <div 
                    className="h-full transition-all duration-500 ease-out group-hover:opacity-80"
                    style={{ 
                      width: `${percentage}%`,
                      backgroundColor: model.color 
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-muted-foreground mt-3">
          1M tokens = approximately 1,500 pages or 30,000 lines of code
        </p>
      </div>
    </div>
  );
}
