"use client";

import React from "react"

import { useEffect, useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Clock, Timer, TrendingUp } from "lucide-react";

interface MetricConfig {
  value: number;
  suffix: string;
  label: string;
  description: string;
  icon: React.ReactNode;
}

const metrics: MetricConfig[] = [
  {
    value: 48,
    suffix: " hours",
    label: "Migration Speed",
    description: "Equifax migrated to Workspace, achieving ruthless collaboration",
    icon: <Clock className="w-7 h-7" />,
  },
  {
    value: 7,
    suffix: " hrs/week",
    label: "Time Saved",
    description: "MEDITECH saves per employee using Gemini in healthcare",
    icon: <Timer className="w-7 h-7" />,
  },
  {
    value: 50,
    suffix: "% ROI",
    label: "ROI Improvement",
    description: "Incubeta achieved on marketing campaigns through AI insights",
    icon: <TrendingUp className="w-7 h-7" />,
  },
];

function useCountAnimation(
  targetValue: number,
  isVisible: boolean,
  duration: number = 2000
) {
  const [currentValue, setCurrentValue] = useState(0);
  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const easeOutExpo = (t: number): number => {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  };

  const animate = useCallback(
    (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutExpo(progress);

      setCurrentValue(Math.round(easedProgress * targetValue));

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    },
    [targetValue, duration]
  );

  useEffect(() => {
    if (isVisible && currentValue === 0) {
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isVisible, animate, currentValue]);

  return currentValue;
}

function MetricCounter({
  config,
  isVisible,
  delay,
}: {
  config: MetricConfig;
  isVisible: boolean;
  delay: number;
}) {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const count = useCountAnimation(config.value, shouldAnimate, 2000);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setShouldAnimate(true);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [isVisible, delay]);

  return (
    <div
      className={cn(
        "relative bg-card border-2 border-border p-8 text-center transition-all duration-500",
        "hover:border-[#0066FF] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_0_rgba(0,102,255,0.2)] cursor-pointer",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{
        transitionDelay: `${delay}ms`,
      }}
    >
      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#E6F0FF] transform rotate-45 translate-x-12 -translate-y-12" />
      </div>

      {/* Icon */}
      <div className="inline-flex items-center justify-center w-14 h-14 bg-[#E6F0FF] text-[#0066FF] mb-4 mx-auto transition-colors duration-300 group-hover:bg-[#0066FF] group-hover:text-white">
        {config.icon}
      </div>

      {/* Animated Number */}
      <div className="relative mb-2">
        <span
          className={cn(
            "text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#0066FF] tabular-nums tracking-tight",
            "transition-transform duration-300"
          )}
        >
          {count}
        </span>
        <span className="text-2xl md:text-3xl font-bold text-[#0066FF] ml-1">
          {config.suffix}
        </span>
      </div>

      {/* Label */}
      <h4 className="text-lg font-bold text-foreground mb-2">{config.label}</h4>

      {/* Description */}
      <p className="text-sm text-muted-foreground leading-relaxed max-w-[280px] mx-auto">
        {config.description}
      </p>

      {/* Bottom accent line */}
      <div
        className={cn(
          "absolute bottom-0 left-0 h-1 bg-[#0066FF] transition-all duration-1000 ease-out",
          shouldAnimate ? "w-full" : "w-0"
        )}
        style={{
          transitionDelay: `${delay + 500}ms`,
        }}
      />
    </div>
  );
}

export function AnimatedMetricCounters() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.4,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full">
      {/* Section intro */}
      <div
        className={cn(
          "text-center mb-10 transition-all duration-500",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Real organizations are seeing transformative results with Gemini integration.
          These numbers represent verified outcomes from industry leaders.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {metrics.map((metric, index) => (
          <MetricCounter
            key={metric.label}
            config={metric}
            isVisible={isVisible}
            delay={index * 150}
          />
        ))}
      </div>

      {/* Bottom connector line */}
      <div className="relative mt-10">
        <div
          className={cn(
            "h-px bg-gradient-to-r from-transparent via-[#0066FF] to-transparent mx-auto transition-all duration-1000",
            isVisible ? "w-full opacity-100" : "w-0 opacity-0"
          )}
          style={{
            transitionDelay: "800ms",
          }}
        />
        <div
          className={cn(
            "absolute left-1/2 -translate-x-1/2 -top-2 w-4 h-4 border-2 border-[#0066FF] bg-card transform rotate-45 transition-all duration-500",
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-0"
          )}
          style={{
            transitionDelay: "1200ms",
          }}
        />
      </div>
    </div>
  );
}
