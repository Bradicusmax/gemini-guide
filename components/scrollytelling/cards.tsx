import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BrutalistCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "royal" | "entrepreneur" | "executive" | "creative";
  hover?: boolean;
}

export function BrutalistCard({
  children,
  className,
  variant = "default",
  hover = true,
}: BrutalistCardProps) {
  const variantStyles = {
    default: "border-border",
    royal: "border-[#0066FF]",
    entrepreneur: "border-emerald-500",
    executive: "border-violet-500",
    creative: "border-amber-500",
  };

  return (
    <div
      className={cn(
        "bg-card border-2 p-6 md:p-8 transition-all duration-200",
        variantStyles[variant],
        hover && "hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_0_rgba(0,102,255,0.2)] cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}

interface MetricCardProps {
  metric: string;
  description: string;
  sentiment?: "good" | "neutral" | "bad";
  className?: string;
}

export function MetricCard({
  metric,
  description,
  sentiment = "good",
  className,
}: MetricCardProps) {
  const sentimentStyles = {
    good: "text-emerald-600 border-emerald-500",
    neutral: "text-[#0066FF] border-[#0066FF]",
    bad: "text-red-600 border-red-500",
  };

  return (
    <div
      className={cn(
        "bg-white border-l-4 p-5",
        sentimentStyles[sentiment],
        className
      )}
    >
      <div className={cn("text-3xl md:text-4xl font-extrabold mb-2", sentimentStyles[sentiment].split(" ")[0])}>
        {metric}
      </div>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  className,
}: FeatureCardProps) {
  return (
    <div
      className={cn(
        "group bg-white border-2 border-border p-6 transition-all duration-200",
        "hover:border-[#0066FF] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_0_rgba(0,102,255,0.15)]",
        className
      )}
    >
      <div className="w-12 h-12 bg-[#E6F0FF] text-[#0066FF] flex items-center justify-center mb-4 transition-colors group-hover:bg-[#0066FF] group-hover:text-white">
        {icon}
      </div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
}

interface GradientBoxProps {
  children: ReactNode;
  className?: string;
}

export function GradientInsightBox({ children, className }: GradientBoxProps) {
  return (
    <div
      className={cn(
        "relative bg-gradient-to-r from-[#0066FF] to-[#3385FF] p-6 md:p-8 text-white",
        "border-l-4 border-white/30",
        className
      )}
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 transform rotate-45 translate-x-12 -translate-y-6" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
