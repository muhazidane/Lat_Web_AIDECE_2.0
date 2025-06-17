"use client";
/* eslint-disable */

import { useEffect, useState, useRef } from "react";
import {
  BarChart3,
  Bot,
  Headphones,
  FileText,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

export default function ProductsSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [animatedProducts, setAnimatedProducts] = useState<Set<number>>(
    new Set()
  );
  const [currentImageIndex, setCurrentImageIndex] = useState<{
    [key: number]: number;
  }>({});
  const timelineRef = useRef<HTMLDivElement>(null);

  const products = [
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "AI Reporting",
      description:
        "Real-time financial reporting tool with high accuracy, capable of generating dynamic charts and Excel outputs while integrating with platforms like WhatsApp for streamlined access.",
      images: [
        "product-demos/report-chatbot.png",
        "product-demos/report-chatbot-diagram.png",
        "product-demos/report-chatbot-excel.png",
        "product-demos/report-chatbot-excel2.png",
      ],
      imageLabels: [
        "Report Simulation",
        "Report Simulation Diagram",
        "Report Simulation Excel",
        "Excel File Output",
      ],
      features: [
        "Real-time data processing and analytics",
        "Dynamic chart and Excel outputs",
        "High-accuracy reporting",
        "Integration with WhatsApp and other platforms",
        "Secure on-premise deployment",
      ],
      color: "from-blue-500 to-cyan-500",
      stats: { accuracy: "99.2%", speed: "10x faster", savings: "$2M+" },
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "AI Document Mastering",
      description:
        "Smart AI system to help you organize, search, and ask anything from your documents — all automatically with AI.",
      images: [
        "product-demos/report-chatbot.png",
        "product-demos/report-chatbot-diagram.png",
        "product-demos/report-chatbot-excel.png",
        "product-demos/report-chatbot-excel2.png",
      ],
      imageLabels: [
        "Report Simulation",
        "Report Simulation Diagram",
        "Report Simulation Excel",
        "Excel File Output",
      ],
      features: [
        "AI puts each file in the right folder, even if you upload many at once (AI Grouping Document)",
        "Find any document just by what’s inside it — no need to remember the name (AI Smart Searching)",
        "Ask questions, and the AI will answer based on your documents (AI Smart Chatbot)",
        "Features work together to save time and make your work easier",
        "Can run on your own server or in the cloud, with full data protection",
      ],
      color: "from-purple-500 to-pink-500",
      stats: { satisfaction: "98%", response: "<2s", languages: "25+" },
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "AI Document Reading",
      description:
        "Smart automation for document ingestion and system input—extracting critical data from invoices, bank statements, POs, and more with automated input to other systems such as Accurate. And also, Automatic real-time analysis and checking for data or input errors in documents.",
      images: [
        "product-demos/document-dashboard.png",
        "product-demos/document-upload.png",
        "product-demos/document-result.png",
        "product-demos/document-export.png",
      ],
      imageLabels: [
        "Dashboard",
        "Upload Documents",
        "Result extraction",
        "Export",
      ],
      features: [
        "Auto input to systems like Accurate",
        "Automatic real-time analysis and checking for data or input errors in documents",
        "Reads invoices, bank statements, PO, and more",
        "Real-time reconciliation and dashboards",
        "Auto-categorization of document types",
        "Supports ZIP and bulk uploads",
      ],
      color: "from-blue-500 to-cyan-500",
      stats: { satisfaction: "98%", response: "<2s", languages: "25+" },
    },
    {
      icon: <Bot className="h-8 w-8" />,
      title: "Grobotik – AI Smart Chatbot",
      description:
        "Human-like smart chatbot that supports multilingual, customizable responses with analytics, feedback grouping, conversation summarization, and automatic reporting.",
      images: [
        "product-demos/grobotik-dashboard.png",
        "product-demos/grobotik-knowledge.png",
        "product-demos/grobotik-report.png",
        "product-demos/grobotik-chatbot.png",
      ],
      imageLabels: ["Dashboard", "Knowledge Upload", "Sales Report", "Chatbot"],
      features: [
        "Customizable chatbot name and style",
        "Dynamic and human-like answers",
        "Multilingual support and easy setup",
        "Conversation summarization and grouping",
        "Auto-reporting and feedback classification",
      ],
      color: "from-green-500 to-teal-500",
      stats: { accuracy: "97.8%", calls: "1M+/month", uptime: "99.9%" },
    },
    {
      icon: <Headphones className="h-8 w-8" />,
      title: "AI Voice Agent",
      description:
        "Voice-based customer service automation that inherits all Grobotik features with added voice synthesis, supporting smart, secure conversations across languages and platforms.",
      images: ["/product-demos/voice.png"],
      imageLabels: ["Illustration"],
      features: [
        "All Grobotik features via voice interface",
        "Natural voice conversations",
        "Multilingual voice processing",
        "Conversation analysis and reporting",
        "Secure on-premise voice data handling",
        "Automatic recall and follow-up to re-engage customers",
      ],
      color: "from-orange-500 to-red-500",
      stats: { efficiency: "85%", reports: "10K+", compliance: "100%" },
    },
  ];

  useEffect(() => {
    const initialIndices: { [key: number]: number } = {};
    products.forEach((_, index) => {
      initialIndices[index] = 0;
    });
    setCurrentImageIndex(initialIndices);
  }, []);

  useEffect(() => {
    const intervals: { [key: number]: NodeJS.Timeout } = {};
    animatedProducts.forEach((productIndex) => {
      intervals[productIndex] = setInterval(() => {
        setCurrentImageIndex((prev) => ({
          ...prev,
          [productIndex]:
            (prev[productIndex] + 1) % products[productIndex].images.length,
        }));
      }, 3000);
    });
    return () => Object.values(intervals).forEach(clearInterval);
  }, [animatedProducts, products]);

  const nextImage = (index: number) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [index]: (prev[index] + 1) % products[index].images.length,
    }));
  };

  const prevImage = (index: number) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [index]:
        (prev[index] - 1 + products[index].images.length) %
        products[index].images.length,
    }));
  };

  return (
    <section
      ref={ref}
      id="products"
      className="py-20 bg-white overflow-hidden flex justify-center"
    >
      <div className="container px-4 md:px-6">
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent animate-gradient">
              Products
            </span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg md:text-xl">
            Comprehensive AI solutions designed to transform your financial
            operations and enhance customer experiences.
          </p>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div
            ref={timelineRef}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-sky-500 to-violet-500 rounded-full overflow-hidden"
          >
            <div
              className="w-full bg-gradient-to-b from-sky-500 to-violet-500 rounded-full transition-all duration-300 ease-out"
              style={{
                height: `${scrollProgress * 100}%`,
                transformOrigin: "top",
              }}
            />
          </div>

          <div className="space-y-24">
            {products.map((product, index) => (
              <div
                id={`product-${index}`}
                key={index}
                className={`flex flex-col lg:flex-row ${
                  index % 2 !== 0 ? "lg:flex-row-reverse" : ""
                } items-center gap-10 transition-all duration-800 ${
                  inView
                    ? "opacity-100 translate-x-0"
                    : `opacity-0 ${
                        index % 2 === 0 ? "-translate-x-10" : "translate-x-10"
                      }`
                }`}
                style={{ transitionDelay: `${index * 200 + 600}ms` }}
              >
                <div className="w-full lg:w-5/12 px-2 lg:px-0">
                  <div
                    className={`bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 transition-all duration-700 group ${
                      animatedProducts.has(index)
                        ? "shadow-2xl -translate-y-4 rotate-1 scale-105"
                        : "hover:shadow-2xl hover:-translate-y-2 hover:rotate-1"
                    }`}
                  >
                    <div
                      className={`bg-gradient-to-r ${
                        product.color
                      } text-white rounded-full w-14 h-14 flex items-center justify-center mb-4 md:w-16 md:h-16 transition-all duration-500 ${
                        animatedProducts.has(index)
                          ? "scale-110 rotate-12 animate-bounce"
                          : "group-hover:scale-110 group-hover:rotate-12"
                      }`}
                    >
                      {product.icon}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-4">
                      {product.title}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base mb-6">
                      {product.description}
                    </p>
                    <ul className="space-y-3 mb-6">
                      {product.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-center text-sm text-gray-600"
                        >
                          <div
                            className={`w-2 h-2 bg-gradient-to-r ${product.color} rounded-full mr-3`}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="w-full lg:w-7/12 px-2 lg:px-0">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border transition-all duration-700">
                    <div className="relative bg-white">
                      <img
                        src={
                          product.images[currentImageIndex[index] || 0] ||
                          "/placeholder.svg"
                        }
                        alt={product.imageLabels[currentImageIndex[index] || 0]}
                        className="w-full h-auto object-contain max-h-[300px] sm:max-h-[400px] md:max-h-[500px] transition-all duration-700"
                      />

                      <button
                        onClick={() => prevImage(index)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg z-10"
                      >
                        <ChevronLeft className="h-5 w-5 text-gray-800" />
                      </button>
                      <button
                        onClick={() => nextImage(index)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg z-10"
                      >
                        <ChevronRight className="h-5 w-5 text-gray-800" />
                      </button>

                      <div className="absolute top-4 left-4 bg-white/90 rounded-lg px-3 py-1 text-sm font-semibold text-gray-800 shadow">
                        {product.imageLabels[currentImageIndex[index] || 0]}
                      </div>
                      <div className="absolute top-4 right-4 bg-black/70 text-white text-xs rounded-full px-2 py-0.5">
                        {(currentImageIndex[index] || 0) + 1} /{" "}
                        {product.images.length}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
