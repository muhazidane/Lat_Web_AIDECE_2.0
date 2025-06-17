"use client";
/* eslint-disable */

import { Users, Target, Award, Globe } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import Image from "next/image";
import { Cpu, Users2, Wrench, Handshake } from "lucide-react";

export default function AboutSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const stats = [
    {
      icon: <Cpu className="h-6 w-6" />,
      value: "Next-Gen",
      label: "AI Technology",
    },
    {
      icon: <Users2 className="h-6 w-6" />,
      value: "Expert-Led",
      label: "Data Teams",
    },
    {
      icon: <Wrench className="h-6 w-6" />,
      value: "Fully Custom",
      label: "AI Solutions",
    },
    {
      icon: <Handshake className="h-6 w-6" />,
      value: "End-to-End",
      label: "Client Support",
    },
  ];

  return (
    <section
      ref={ref}
      id="about"
      className="py-20 bg-black text-white flex justify-center"
    >
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Image first */}
          <div
            className={`relative transition-all duration-1000 delay-400 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative rounded-xl overflow-hidden border border-gray-800 shadow-xl">
              <Image
                src="/aboutd.jpg"
                alt="AI.DECE team working"
                width={600}
                height={500}
                className="w-full aspect-[6/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sky-900/20 to-transparent"></div>
            </div>

            {/* Stats overlay */}
            <div
              className={`absolute -bottom-8 -left-8 bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-800 transition-all duration-1000 delay-600  ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className={`text-center transition-all duration-700 ${
                      inView
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                    }`}
                    style={{ transitionDelay: `${index * 100 + 700}ms` }}
                  >
                    <div className="bg-gradient-to-r from-sky-500 to-violet-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                      {stat.icon}
                    </div>
                    <div className="text-xl font-bold text-white">
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Text second */}
          <div>
            <h2
              className={`text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-6 transition-all duration-1000 ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              About{" "}
              <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent animate-gradient">
                AI.DECE
              </span>
            </h2>
            <div className="space-y-4 text-gray-300 md:text-lg">
              <p
                className={`transition-all duration-1000 delay-100 ${
                  inView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
              >
                Founded in 2024, AI.DECE has been at the forefront of
                revolutionizing financial operations through artificial
                intelligence. We specialize in creating intelligent solutions
                that transform how businesses handle financial tasks,data
                analysis, document analysis, customer interactions, and
                decision-making processes.
              </p>
              <p
                className={`transition-all duration-1000 delay-200 ${
                  inView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
              >
                Our team of expert AI engineers, financial analysts, data
                analysis and customer experience specialists work together to
                deliver cutting-edge solutions that drive real business value.
                We believe that AI should be accessible, reliable, and
                transformative for businesses of all sizes.
              </p>
              <p
                className={`transition-all duration-1000 delay-300 ${
                  inView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
              >
                From automated financial analysis, data analysis, document
                analysis, chatbots and voice agents, we're committed to helping
                our clients achieve operational excellence through the power of
                artificial intelligence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
