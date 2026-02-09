"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X, Briefcase, BarChart3, Palette } from "lucide-react";

const navItems = [
  { label: "Overview", href: "#overview" },
  { label: "Entrepreneurs", href: "#entrepreneurs", icon: Briefcase, color: "text-emerald-500" },
  { label: "Executives", href: "#executives", icon: BarChart3, color: "text-violet-500" },
  { label: "Creatives", href: "#creatives", icon: Palette, color: "text-amber-500" },
  { label: "Advanced", href: "#advanced" },
  { label: "Pricing", href: "#pricing" },
  { label: "Roadmap", href: "#roadmap" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Find active section
      const sections = navItems.map((item) => item.href.replace("#", ""));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b-2 border-border shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={cn(
              "font-bold text-lg md:text-xl transition-colors cursor-pointer",
              isScrolled ? "text-foreground" : "text-white"
            )}
          >
            Gemini<span className="text-[#0066FF]">Guide</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <button
                  type="button"
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded-sm transition-all flex items-center gap-1.5 cursor-pointer",
                    isScrolled
                      ? isActive
                        ? "bg-[#0066FF] text-white"
                        : "text-foreground hover:bg-muted"
                      : isActive
                        ? "bg-white/20 text-white"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                  )}
                >
                  {Icon && <Icon className={cn("w-4 h-4", isScrolled && item.color)} />}
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "lg:hidden p-2 rounded-sm transition-colors cursor-pointer",
              isScrolled
                ? "text-foreground hover:bg-muted"
                : "text-white hover:bg-white/10"
            )}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b-2 border-border shadow-lg">
            <div className="py-4 px-4 flex flex-col gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <button
                    type="button"
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={cn(
                      "px-4 py-3 text-base font-medium rounded-sm transition-colors flex items-center gap-2 cursor-pointer text-left",
                      isActive
                        ? "bg-[#0066FF] text-white"
                        : "text-foreground hover:bg-muted"
                    )}
                  >
                    {Icon && <Icon className={cn("w-5 h-5", !isActive && item.color)} />}
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
