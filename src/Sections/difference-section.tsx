"use client";
/* eslint-disable */

import {
  Shield,
  Zap,
  Users,
  Cog,
  Award,
  Clock,
  Computer,
  Wrench,
  Handshake,
  Server,
  LineChart,
  Cpu,
  Users2,
} from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import { scrollToSection } from "@/utils/scrollToSection";

export default function DifferenceSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const differences = [
    {
      icon: <Cpu className="h-8 w-8" />,
      title: "Cutting-Edge Technology",
      description:
        "We leverage the latest advancements in AI, data analytics, and software development to keep your business at the forefront of the industry.",
    },
    {
      icon: <Users2 className="h-8 w-8" />,
      title: "Expert Team",
      description:
        "Our seasoned professionals bring deep experience in AI and data, enabling us to tackle complex challenges and deliver real results.",
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "Custom Solutions",
      description:
        "Every business is unique, and so are our solutions—tailored to fit your needs through personalized strategies and intelligent automation.",
    },
    {
      icon: <Handshake className="h-8 w-8" />,
      title: "Comprehensive Support",
      description:
        "From initial consultation to post-deployment, we provide continuous support and optimization to grow with your business.",
    },
    {
      icon: <Server className="h-8 w-8" />,
      title: "On-Premise Deployment",
      description:
        "Our solutions are installed directly on your infrastructure—ensuring enterprise-grade data privacy and compliance without exposing sensitive info externally.",
    },
    {
      icon: <LineChart className="h-8 w-8" />,
      title: "Smart, Real-Time AI",
      description:
        "Dynamic and accurate real-time data analysis, document processing, and chatbot/voicebot automation—all built with customizable, self-learning AI.",
    },
  ];

  return (
    <section
      ref={ref}
      id="difference"
      className="py-20 bg-black text-white flex justify-center"
    >
      <div className="container px-4 md:px-6">
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
            What Makes Us{" "}
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent animate-gradient">
              Different
            </span>
          </h2>
          <p className="text-gray-300 md:text-xl">
            We don't just provide AI solutions – we deliver transformative
            experiences that drive real business results.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {differences.map((item, index) => (
            <div
              key={index}
              className={`group transition-all duration-700 ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              <div className="bg-gray-900 rounded-xl p-8 shadow-sm border border-gray-800 hover:shadow-lg hover:bg-gray-800 transition-all duration-300 hover:-translate-y-1">
                <div className="bg-gradient-to-r from-sky-500 to-violet-500 text-white rounded-full w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-16 text-center transition-all duration-1000 delay-800 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12 border border-gray-700">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Experience the{" "}
              <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent">
                AI.DECE
              </span>{" "}
              Difference?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Join us and transform your business operations with our AI
              solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-to-r from-sky-500 to-violet-500 hover:from-sky-600 hover:to-violet-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Schedule a Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
