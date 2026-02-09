"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Briefcase, BarChart3, Palette } from "lucide-react";
import { cn } from "@/lib/utils";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleScrollDown = () => {
    const overview = document.getElementById("overview");
    if (overview) {
      const offset = 80;
      const elementPosition = overview.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative min-h-screen bg-[#0066FF] overflow-hidden">
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border-4 border-white rotate-12" />
        <div className="absolute top-40 right-20 w-24 h-24 border-4 border-white -rotate-6" />
        <div className="absolute bottom-32 left-1/4 w-40 h-40 border-4 border-white rotate-45" />
        <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-white/20" />
        <div className="absolute bottom-20 right-10 w-28 h-28 border-4 border-white rotate-12" />
        <div className="absolute top-1/2 left-16 w-16 h-16 bg-white/10 rotate-45" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl min-h-screen flex flex-col justify-center pt-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 bg-white/10 border-2 border-white/20 text-white text-sm font-medium mb-8 transition-all duration-700",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            Comprehensive AI Ecosystem Guide
          </div>

          {/* Title */}
          <h1
            className={cn(
              "text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] tracking-tight text-balance mb-6 transition-all duration-700 delay-100",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            How to Get the Most Out of the{" "}
            <span className="text-white/90 underline decoration-white/30 underline-offset-4 decoration-4">
              Google Gemini
            </span>{" "}
            AI Ecosystem
          </h1>

          {/* Subtitle */}
          <p
            className={cn(
              "text-xl md:text-2xl text-white/80 max-w-2xl leading-relaxed mb-10 transition-all duration-700 delay-200",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            A comprehensive guide for entrepreneurs, executives, and creatives 
            to maximize AI-powered productivity and innovation.
          </p>

          {/* Role Cards */}
          <div
            className={cn(
              "flex flex-wrap gap-4 transition-all duration-700 delay-300",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <a
              href="#entrepreneurs"
              className="group flex items-center gap-3 px-5 py-3 bg-white text-[#0A1628] font-semibold transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_0_rgba(255,255,255,0.3)]"
            >
              <Briefcase className="w-5 h-5 text-emerald-600" />
              Entrepreneurs
            </a>
            <a
              href="#executives"
              className="group flex items-center gap-3 px-5 py-3 bg-white/10 border-2 border-white/30 text-white font-semibold transition-all hover:bg-white/20 hover:translate-x-[-2px] hover:translate-y-[-2px]"
            >
              <BarChart3 className="w-5 h-5 text-violet-300" />
              Executives
            </a>
            <a
              href="#creatives"
              className="group flex items-center gap-3 px-5 py-3 bg-white/10 border-2 border-white/30 text-white font-semibold transition-all hover:bg-white/20 hover:translate-x-[-2px] hover:translate-y-[-2px]"
            >
              <Palette className="w-5 h-5 text-amber-300" />
              Creatives
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          type="button"
          onClick={handleScrollDown}
          className={cn(
            "absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/60 hover:text-white transition-all cursor-pointer",
            isVisible ? "opacity-100" : "opacity-0"
          )}
          aria-label="Scroll to content"
        >
          <span className="text-sm font-medium mb-2">Explore Guide</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </button>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
