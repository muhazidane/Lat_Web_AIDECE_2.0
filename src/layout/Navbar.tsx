"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const smoothScrollTo = (element: HTMLElement, duration: number = 500) => {
    const targetPosition =
      element.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime: number | null = null;

    const easeInOutQuad = (
      time: number,
      start: number,
      change: number,
      duration: number
    ) => {
      time /= duration / 2;
      if (time < 1) return (change / 2) * time * time + start;
      time--;
      return (-change / 2) * (time * (time - 2) - 1) + start;
    };

    const animation = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(animation);
    };

    requestAnimationFrame(animation);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["about", "products", "difference", "contact"];
      let currentSection = "hero";

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200) {
            currentSection = section;
          }
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      smoothScrollTo(element, 1000);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 overflow-hidden ${
          scrolled ? "bg-white backdrop-blur-md shadow-md" : "bg-white"
        }`}
      >
        <div className="container flex h-20 items-center justify-between px-4 md:px-6 mx-auto">
          <div className="flex items-center gap-2 w-fit">
            <Link href="/" className="flex items-center w-fit">
              <Image
                src="/Logo.png"
                alt="AI.DECE Logo"
                width={750}
                height={750}
                className="h-[10%] w-[70%] object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {["about", "products", "difference", "contact"].map((id, index) => {
              const labels = ["About", "Products", "Why Choose Us", "Contact"];
              return (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`text-sm font-medium transition-all duration-300 relative px-2 py-1 ${
                    activeSection === id
                      ? "text-sky-600"
                      : "text-gray-700 hover:text-sky-600"
                  }`}
                >
                  {labels[index]}
                  {activeSection === id && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-sky-500 to-violet-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Button */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              onClick={() => scrollToSection("contact")}
              size="sm"
              className="bg-gradient-to-r from-sky-500 to-violet-500 text-white hover:scale-105 transition-all duration-300 rounded-2xl p-5"
            >
              Request Demo
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/90 shadow-md border border-gray-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-white/95 backdrop-blur-lg z-[999] overflow-y-auto md:hidden">
          <div className="flex justify-end p-4">
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-full hover:bg-gray-200"
            >
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col items-center justify-center px-4 space-y-8 pb-20">
            {["about", "products", "difference", "contact"].map((id, index) => {
              const labels = ["About", "Products", "Why Choose Us", "Contact"];
              return (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className="py-3 text-xl font-medium hover:text-sky-600 transition-colors"
                >
                  {labels[index]}
                </button>
              );
            })}
            <div className="flex flex-col gap-4 mt-8 w-full max-w-xs">
              <Button
                onClick={() => scrollToSection("contact")}
                size="lg"
                className="w-full bg-gradient-to-r from-sky-500 to-violet-500 hover:from-sky-600 hover:to-violet-600 text-white"
              >
                Request Demo
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
