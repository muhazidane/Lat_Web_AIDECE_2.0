"use client";
/* eslint-disable */

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Bot, Headphones } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import Image from "next/image";
import { scrollToSection } from "@/utils/scrollToSection";

export default function HeroSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      ref={ref}
      className="relative py-20 md:py-28 overflow-hidden flex justify-center"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50/50 to-violet-50/50 -z-10" />

      <div className="container px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="flex flex-col gap-6">
            <div
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-gradient-to-r from-sky-100 to-violet-100 text-sky-900 w-fit transition-all duration-1000 ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-10"
              }`}
            >
              <span>Transforming Business with AI</span>
            </div>
            <h1
              className={`text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter transition-all duration-1000 delay-100 ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-10"
              }`}
            >
              Intelligent Business Solutions Powered by{" "}
              <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent animate-gradient">
                AI
              </span>
            </h1>
            <p
              className={`text-gray-600 md:text-xl max-w-[600px] transition-all duration-1000 delay-200 ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-10"
              }`}
            >
              AI.DECE delivers cutting-edge AI solutions for financial tasks,
              data analysis, document analysis, intelligent chatbots, and voice
              agents that streamline your business operations and enhance
              customer experiences.
            </p>

            <Button
              type="submit"
              onClick={() => scrollToSection("contact", 30)}
              className="bg-gradient-to-r from-sky-500 to-violet-500 w-40 py-5 text-white group"
            >
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                Request Demo
              </span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-2 " />
            </Button>

            <div
              className={`flex items-center gap-4 text-sm text-gray-500 mt-4 transition-all duration-1000 delay-400 ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-10"
              }`}
            >
              <div className="flex items-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-sky-600"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-sky-600"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Free Demo</span>
              </div>
            </div>
          </div>

          <div
            className={`relative transition-all duration-1000 delay-500 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative rounded-xl overflow-hidden">
              {/* <img
                src="/placeholder.svg?height=600&width=800"
                alt="AI.DECE platform dashboard"
                className="w-full aspect-[4/3] object-cover"
              /> */}
              <Image
                src="/new-hero.png"
                alt="AI.DECE platform dashboard"
                width={800}
                height={600}
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white bg-gradient-to-t from-gray-800/90">
                <h3 className="text-xl font-semibold">AI.DECE</h3>
                <p className="text-sm opacity-90">
                  Intelligent insights for your business solutions
                </p>
              </div>
              {/* <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div> */}
            </div>

            {/* Floating feature cards */}
            {/* <div
              className={`absolute -top-6 -right-6 bg-white rounded-lg p-4 shadow-lg border hidden md:flex items-center gap-3 transition-all duration-1000 delay-700 ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="bg-gradient-to-r from-sky-100 to-violet-100 p-2 rounded-full">
                <BarChart3 className="h-5 w-5 text-sky-600" />
              </div>
              <div>
                <h4 className="font-medium text-sm">Financial Analysis</h4>
                <p className="text-xs text-gray-500">Automated insights</p>
              </div>
            </div>

            <div
              className={`absolute bottom-24 -left-6 bg-white rounded-lg p-4 shadow-lg border hidden md:flex items-center gap-3 transition-all duration-1000 delay-800 ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="bg-gradient-to-r from-sky-100 to-violet-100 p-2 rounded-full">
                <Bot className="h-5 w-5 text-sky-600" />
              </div>
              <div>
                <h4 className="font-medium text-sm">AI Chatbots</h4>
                <p className="text-xs text-gray-500">24/7 customer support</p>
              </div>
            </div> */}
            {/* 
            <div
              className={`absolute top-1/2 -right-4 transform -translate-y-1/2 bg-white rounded-lg p-4 shadow-lg border hidden lg:flex items-center gap-3 transition-all duration-1000 delay-900 ${
                inView
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-10"
              }`}
            >
              <div className="bg-gradient-to-r from-sky-100 to-violet-100 p-2 rounded-full">
                <Headphones className="h-5 w-5 text-sky-600" />
              </div>
              <div>
                <h4 className="font-medium text-sm">Voice Agents</h4>
                <p className="text-xs text-gray-500">Natural conversations</p>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
