"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import { 
  Play, 
  Sparkles, 
  Copy, 
  Check, 
  RefreshCw,
  ChevronRight,
  Zap,
  Target,
  MessageSquare
} from "lucide-react";

// Example prompts for demonstration
const PROMPT_EXAMPLES = {
  basic: {
    label: "Basic Prompt",
    content: `Write me a marketing email for my product launch.`,
    outputPreview: `Subject: New Product Launch!

Hi there,

We're excited to announce our new product. It's really great and we think you'll love it.

Check it out on our website.

Thanks,
The Team`,
    qualityScore: 42,
  },
  optimized: {
    label: "Optimized Prompt",
    content: `You are an expert email copywriter specializing in product launches.

TASK: Write a compelling marketing email for a SaaS product launch.

CONTEXT:
- Product: AI-powered project management tool
- Target audience: Tech startup founders (25-45 years old)
- Unique selling points: 50% faster task completion, AI prioritization
- Tone: Professional yet approachable, innovative

REQUIREMENTS:
1. Subject line: Create 3 options (A/B testing ready)
2. Opening hook: Address a pain point immediately
3. Body: Focus on benefits, not features (use 2-3 bullet points)
4. Social proof: Mention "500+ beta users" statistic
5. CTA: Clear, action-oriented, creates urgency
6. Length: 150-200 words maximum

FORMAT: Output as structured email with clear sections labeled.`,
    outputPreview: `**Subject Line Options:**
A) "Stop drowning in tasks—your AI project manager is here"
B) "500+ founders just cut their workload in half"
C) "[Name], what would you do with 10 extra hours/week?"

---

**Email Body:**

Hi [Name],

You didn't start your company to spend 60% of your time managing tasks instead of building.

Yet here we are.

**Introducing TaskFlow AI**—the project management tool that actually manages for you.

Here's what 500+ beta users discovered:

→ **50% faster task completion** with AI-powered prioritization
→ **Zero context switching**—your entire workflow in one view
→ **Smart deadlines** that adapt to your team's actual velocity

"TaskFlow cut our sprint planning from 4 hours to 45 minutes." 
— Sarah Chen, Founder @ TechStart

**[Start Your Free Trial →]**

Early adopters get 3 months free. Offer expires Friday.

To building smarter,
The TaskFlow Team

P.S. No credit card required. Setup takes 2 minutes.`,
    qualityScore: 94,
  },
};

// Syntax highlighting patterns for the prompt editor
const highlightSyntax = (text: string) => {
  // Keywords to highlight
  const keywords = [
    "TASK:", "CONTEXT:", "REQUIREMENTS:", "FORMAT:", "OUTPUT:",
    "ROLE:", "PERSONA:", "CONSTRAINTS:", "EXAMPLES:", "TONE:",
  ];
  
  let result = text;
  
  // Escape HTML first
  result = result
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  
  // Highlight keywords
  keywords.forEach(keyword => {
    const regex = new RegExp(`(^|\\n)(${keyword.replace(":", "\\:")})`, "g");
    result = result.replace(regex, `$1<span class="text-amber-400 font-semibold">${keyword}</span>`);
  });
  
  // Highlight numbered lists
  result = result.replace(/(\d+\.)\s/g, '<span class="text-cyan-400">$1</span> ');
  
  // Highlight quoted text
  result = result.replace(/"([^"]+)"/g, '<span class="text-emerald-400">"$1"</span>');
  
  // Highlight bullet points
  result = result.replace(/^(\s*[-→•])/gm, '<span class="text-[#5EBAFF]">$1</span>');
  
  return result;
};

// Quality score indicator component
function QualityScoreIndicator({ 
  score, 
  isAnimating 
}: { 
  score: number; 
  isAnimating: boolean;
}) {
  const [displayScore, setDisplayScore] = useState(0);
  const animationRef = useRef<number>();

  useEffect(() => {
    if (isAnimating) {
      setDisplayScore(0);
      const duration = 1500;
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Easing function for smooth animation
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayScore(Math.round(score * eased));
        
        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animate);
        }
      };
      
      animationRef.current = requestAnimationFrame(animate);
    } else {
      setDisplayScore(score);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [score, isAnimating]);

  const getScoreColor = (s: number) => {
    if (s >= 80) return "text-emerald-400";
    if (s >= 60) return "text-amber-400";
    return "text-red-400";
  };

  const getProgressColor = (s: number) => {
    if (s >= 80) return "bg-emerald-500";
    if (s >= 60) return "bg-amber-500";
    return "bg-red-500";
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-slate-400 uppercase tracking-wider">Quality Score</span>
          <span className={cn("text-2xl font-bold font-mono", getScoreColor(displayScore))}>
            {displayScore}
          </span>
        </div>
        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
          <div 
            className={cn(
              "h-full rounded-full transition-all duration-300",
              getProgressColor(displayScore)
            )}
            style={{ width: `${displayScore}%` }}
          />
        </div>
      </div>
    </div>
  );
}

// Code editor component
function CodeEditor({
  value,
  onChange,
  readOnly = false,
  label,
  className,
}: {
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  label: string;
  className?: string;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  const lineNumbers = value.split("\n").length;

  return (
    <div className={cn("flex flex-col h-full", className)}>
      {/* Editor header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#1a2744] border-b border-slate-600/50">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="ml-3 text-sm text-slate-300 font-medium">{label}</span>
        </div>
        {!readOnly && (
          <span className="text-xs text-emerald-400 flex items-center gap-1">
            <span className="inline-block w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            Click to edit
          </span>
        )}
      </div>
      
      {/* Editor body */}
      <div className="flex-1 flex overflow-hidden bg-[#0d1626]">
        {/* Line numbers */}
        <div className="flex-shrink-0 py-4 px-3 text-right select-none border-r border-slate-700/50 bg-[#0a1220]">
          {Array.from({ length: lineNumbers }, (_, i) => (
            <div key={i} className="text-xs text-slate-600 font-mono leading-6 h-6">
              {i + 1}
            </div>
          ))}
        </div>
        
        {/* Code area */}
        <div className="relative flex-1 overflow-hidden">
          {/* Syntax highlighted background */}
          <div
            ref={highlightRef}
            className="absolute inset-0 py-4 px-4 font-mono text-sm leading-6 whitespace-pre-wrap break-words overflow-auto pointer-events-none text-slate-300"
            dangerouslySetInnerHTML={{ __html: highlightSyntax(value) }}
            aria-hidden="true"
          />
          
          {/* Actual textarea */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            onScroll={handleScroll}
            readOnly={readOnly}
            placeholder={!readOnly ? "Type your prompt here..." : ""}
            className={cn(
              "absolute inset-0 w-full h-full py-4 px-4 font-mono text-sm leading-6",
              "bg-transparent text-transparent caret-white",
              "resize-none outline-none border-none",
              "selection:bg-[#0066FF]/40 placeholder:text-slate-600",
              readOnly ? "cursor-default" : "hover:bg-[#0066FF]/5"
            )}
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}

// Output display component
function OutputDisplay({ output, isLoading }: { output: string; isLoading: boolean }) {
  const [displayedOutput, setDisplayedOutput] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isLoading) {
      setDisplayedOutput("");
      return;
    }

    if (!output) {
      setDisplayedOutput("");
      return;
    }

    // Typewriter effect
    let index = 0;
    const chars = output.split("");
    const interval = setInterval(() => {
      if (index < chars.length) {
        setDisplayedOutput(prev => prev + chars[index]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 5);

    return () => clearInterval(interval);
  }, [output, isLoading]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Parse markdown-like formatting for display
  const formatOutput = (text: string) => {
    return text
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-white">$1</strong>')
      .replace(/^(#{1,3})\s(.+)$/gm, '<span class="text-[#5EBAFF] font-semibold">$2</span>')
      .replace(/^---$/gm, '<hr class="border-slate-600 my-3" />')
      .replace(/→/g, '<span class="text-emerald-400">→</span>')
      .replace(/\[([^\]]+)\]/g, '<span class="text-[#0066FF] underline cursor-pointer">$1</span>');
  };

  return (
    <div className="flex flex-col h-full bg-[#0d1626]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#1a2744] border-b border-slate-700">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#0066FF]" />
          <span className="text-sm text-slate-300 font-medium">Gemini Output</span>
        </div>
        <button
          onClick={handleCopy}
          disabled={!output || isLoading}
          className={cn(
            "p-1.5 rounded transition-colors cursor-pointer",
            "text-slate-400 hover:text-white hover:bg-slate-700",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
          title="Copy output"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      
      {/* Output content */}
      <div className="flex-1 overflow-auto p-4 font-mono text-sm text-slate-300 leading-relaxed">
        {isLoading ? (
          <div className="flex items-center gap-3">
            <div className="animate-spin">
              <RefreshCw className="w-4 h-4 text-[#0066FF]" />
            </div>
            <span className="text-slate-400">Generating response...</span>
          </div>
        ) : displayedOutput ? (
          <div 
            className="whitespace-pre-wrap"
            dangerouslySetInnerHTML={{ __html: formatOutput(displayedOutput) }}
          />
        ) : (
          <div className="text-slate-500 italic flex items-center gap-2">
            <ChevronRight className="w-4 h-4" />
            Click &quot;Run Prompt&quot; to see the simulated output
          </div>
        )}
      </div>
    </div>
  );
}

export function PromptPlayground() {
  const [mode, setMode] = useState<"basic" | "optimized">("basic");
  const [editablePrompt, setEditablePrompt] = useState(PROMPT_EXAMPLES.basic.content);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [showScore, setShowScore] = useState(false);
  const [isScoreAnimating, setIsScoreAnimating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection observer for scroll-triggered animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          setIsVisible(true);
        }
      },
      { threshold: 0.4 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Handle mode change
  const handleModeChange = useCallback((newMode: "basic" | "optimized") => {
    setMode(newMode);
    setEditablePrompt(PROMPT_EXAMPLES[newMode].content);
    setOutput("");
    setShowScore(true);
    setIsScoreAnimating(true);
    
    // Reset animation flag after animation completes
    setTimeout(() => setIsScoreAnimating(false), 1600);
  }, []);

  // Handle run prompt
  const handleRun = useCallback(() => {
    setIsRunning(true);
    setOutput("");
    setShowScore(true);
    setIsScoreAnimating(true);
    
    // Simulate API call delay
    setTimeout(() => {
      setOutput(PROMPT_EXAMPLES[mode].outputPreview);
      setIsRunning(false);
      setTimeout(() => setIsScoreAnimating(false), 1600);
    }, 1500);
  }, [mode]);

  const currentScore = PROMPT_EXAMPLES[mode].qualityScore;

  return (
    <div 
      ref={containerRef}
      className={cn(
        "w-full transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
    >
      {/* Description */}
      <div className="mb-4 p-4 bg-white border-2 border-slate-800 shadow-[4px_4px_0_0_rgba(0,0,0,0.1)]">
        <p className="text-sm text-slate-700 leading-relaxed">
          <strong className="text-slate-900">Try it yourself:</strong> Toggle between basic and optimized prompts to see how structured prompt engineering dramatically improves output quality. Edit the prompt on the left and click <strong className="text-[#0066FF]">Run Prompt</strong> to see simulated results.
        </p>
      </div>
      
      {/* Control bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-0 p-4 bg-[#132238] border-2 border-slate-800 rounded-t">
        {/* Mode toggle */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-semibold text-slate-300 mr-2">Compare:</span>
          <div className="flex bg-slate-800 rounded-sm p-1 border border-slate-700">
            <button
              onClick={() => handleModeChange("basic")}
              className={cn(
                "px-4 py-2 text-sm font-semibold rounded-sm transition-all cursor-pointer",
                mode === "basic"
                  ? "bg-[#0066FF] text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]"
                  : "text-slate-400 hover:text-white hover:bg-slate-700/50"
              )}
            >
              Basic
            </button>
            <button
              onClick={() => handleModeChange("optimized")}
              className={cn(
                "px-4 py-2 text-sm font-semibold rounded-sm transition-all cursor-pointer flex items-center gap-1.5",
                mode === "optimized"
                  ? "bg-[#0066FF] text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]"
                  : "text-slate-400 hover:text-white hover:bg-slate-700/50"
              )}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Optimized
            </button>
          </div>
        </div>

        {/* Quality score and run button */}
        <div className="flex items-center gap-4 w-full sm:w-auto">
          {showScore && (
            <div className="flex-1 sm:flex-initial sm:w-48">
              <QualityScoreIndicator score={currentScore} isAnimating={isScoreAnimating} />
            </div>
          )}
          <button
            onClick={handleRun}
            disabled={isRunning}
            className={cn(
              "flex items-center gap-2 px-6 py-3 font-bold text-white rounded-sm cursor-pointer border-2 border-transparent",
              "bg-[#0066FF] hover:bg-[#0052CC] transition-all",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              "shadow-[0_4px_0_0_#003d99,0_0_0_2px_#1e293b] hover:shadow-[0_2px_0_0_#003d99,0_0_0_2px_#1e293b] hover:translate-y-0.5",
              "active:shadow-[0_0_0_2px_#1e293b] active:translate-y-1"
            )}
          >
            {isRunning ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                Run Prompt
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main editor area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-2 border-t-0 border-slate-800 rounded-b overflow-hidden shadow-[6px_6px_0_0_rgba(0,0,0,0.15)]">
        {/* Left panel - Prompt editor */}
        <div className="h-[400px] lg:h-[480px] border-b-2 lg:border-b-0 lg:border-r-2 border-slate-800">
          <CodeEditor
            value={editablePrompt}
            onChange={setEditablePrompt}
            label={mode === "basic" ? "prompt.txt" : "optimized-prompt.txt"}
          />
        </div>

        {/* Right panel - Output */}
        <div className="h-[400px] lg:h-[480px]">
          <OutputDisplay output={output} isLoading={isRunning} />
        </div>
      </div>

      {/* Tips section */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-start gap-3 p-4 bg-white border-2 border-slate-800 shadow-[4px_4px_0_0_#0066FF]">
          <Target className="w-5 h-5 text-[#0066FF] flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-sm text-slate-900">Be Specific</h4>
            <p className="text-xs text-slate-600 mt-1">
              Define role, context, and exact output format for consistent results.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-4 bg-white border-2 border-slate-800 shadow-[4px_4px_0_0_#10b981]">
          <Zap className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-sm text-slate-900">Use Structure</h4>
            <p className="text-xs text-slate-600 mt-1">
              Labels like TASK, CONTEXT, and REQUIREMENTS guide the AI effectively.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-4 bg-white border-2 border-slate-800 shadow-[4px_4px_0_0_#f59e0b]">
          <Sparkles className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-sm text-slate-900">Add Constraints</h4>
            <p className="text-xs text-slate-600 mt-1">
              Word limits, tone, and specific requirements dramatically improve output.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
