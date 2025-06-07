"use client"

import { useEffect, useState, useRef } from "react"
import { BarChart3, Bot, Headphones, FileText, ArrowRight, ChevronLeft, ChevronRight, Voicemail, VoicemailIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useInView } from "@/hooks/use-in-view"

export default function ProductsSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [scrollProgress, setScrollProgress] = useState(0)
  const [animatedProducts, setAnimatedProducts] = useState<Set<number>>(new Set())
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: number]: number }>({})
  const timelineRef = useRef<HTMLDivElement>(null)

  const products = [
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "AI Reporting",
      description:
        "Real-time financial reporting tool with high accuracy, capable of generating dynamic charts and Excel outputs while integrating with platforms like WhatsApp for streamlined access.",
      images: [
        "product-demos/report-chatbot.png",
      ],
      imageLabels: ["Dashboard Overview"],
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
      title: "AI Document Reading",
      description:
        "Smart automation for document ingestion and system input—extracting data from invoices, bank statements, and POs with reconciliation, auto-classification, and live dashboards.",
      images: [
        "product-demos/document-dashboard.png",
        "product-demos/document-upload.png",
        "product-demos/document-export.png",
        "product-demos/document-transactions.png",
      ],
      imageLabels:["Dashboard", "Upload Documents", "Export", "Transactions"],
      features: [
        "Auto input to systems like Accurate",
        "Reads invoices, bank statements, POs",
        "Real-time reconciliation and dashboards",
        "Auto-categorization of document types",
        "Supports ZIP and bulk uploads",
      ],
      color: "from-purple-500 to-pink-500",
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
      imageLabels: ["Dashboard", "Knowledge Upload", "Saled Report", "Chatbot"],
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
      images: [
        "/placeholder.svg?height=600&width=900&text=Report+Builder",
        "/placeholder.svg?height=600&width=900&text=Template+Library",
        "/placeholder.svg?height=600&width=900&text=Data+Processing",
        "/placeholder.svg?height=600&width=900&text=Export+Options",
      ],
      imageLabels: ["Report Builder", "Template Library", "Data Processing", "Export Options"],
      features: [
        "All Grobotik features via voice interface",
        "Natural voice conversations",
        "Multilingual voice processing",
        "Conversation analysis and reporting",
        "Secure on-premise voice data handling",
      ],
      color: "from-orange-500 to-red-500",
      stats: { efficiency: "85%", reports: "10K+", compliance: "100%" },
    },
  ]
  

  // Initialize image indices
  useEffect(() => {
    const initialIndices: { [key: number]: number } = {}
    products.forEach((_, index) => {
      initialIndices[index] = 0
    })
    setCurrentImageIndex(initialIndices)
  }, [])

  // Auto-advance images for animated products
  useEffect(() => {
    const intervals: { [key: number]: NodeJS.Timeout } = {}

    animatedProducts.forEach((productIndex) => {
      intervals[productIndex] = setInterval(() => {
        setCurrentImageIndex((prev) => ({
          ...prev,
          [productIndex]: (prev[productIndex] + 1) % products[productIndex].images.length,
        }))
      }, 3000) // Change image every 3 seconds
    })

    return () => {
      Object.values(intervals).forEach(clearInterval)
    }
  }, [animatedProducts, products])
  
  const nextImage = (productIndex: number) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [productIndex]: (prev[productIndex] + 1) % products[productIndex].images.length,
    }))
  }

  const prevImage = (productIndex: number) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [productIndex]:
        (prev[productIndex] - 1 + products[productIndex].images.length) % products[productIndex].images.length,
    }))
  }

  const goToImage = (productIndex: number, imageIndex: number) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [productIndex]: imageIndex,
    }))
  }

  return (
    <section ref={ref} id="products" className="py-20 bg-white overflow-hidden flex justify-center">
      <div className="container px-4 md:px-6">
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent animate-gradient">
              Products
            </span>
          </h2>
          <p className="text-gray-600 md:text-xl">
            Comprehensive AI solutions designed to transform your financial operations and enhance customer experiences.
          </p>
        </div>

        {/* Timeline Style */}
        <div className="relative max-w-7xl mx-auto">
          {/* Animated timeline line */}
          <div
            ref={timelineRef}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-sky-500 to-violet-500 rounded-full overflow-hidden"
          >
            {/* Animated blue fill */}
            <div
              className="w-full bg-gradient-to-b from-sky-500 to-violet-500 rounded-full transition-all duration-300 ease-out"
              style={{
                height: `${scrollProgress * 100}%`,
                transformOrigin: "top",
              }}
            />
          </div>

          <div className="space-y-20">
            {products.map((product, index) => (
              <div
                key={index}
                className={`flex items-center gap-12 transition-all duration-800 ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                } ${
                  inView
                    ? "opacity-100 translate-x-0"
                    : `opacity-0 ${index % 2 === 0 ? "-translate-x-10" : "translate-x-10"}`
                }`}
                style={{ transitionDelay: `${index * 200 + 600}ms` }}
              >

                {/* Content with enhanced animations */}
                <div className={`w-5/12 ${index % 2 === 0 ? "text-right pr-12" : "text-left pl-12"}`}>
                  <div
                    className={`bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-700 group ${
                      animatedProducts.has(index)
                        ? "shadow-2xl -translate-y-4 rotate-1 scale-105"
                        : "hover:shadow-2xl hover:-translate-y-2 hover:rotate-1"
                    }`}
                  >
                    <div
                      className={`bg-gradient-to-r ${product.color} text-white rounded-full w-16 h-16 flex items-center justify-center mb-6 transition-all duration-500 ${
                        animatedProducts.has(index)
                          ? "scale-110 rotate-12 animate-bounce"
                          : "group-hover:scale-110 group-hover:rotate-12"
                      } ${index % 2 === 0 ? "ml-auto" : ""}`}
                    >
                      <div
                        className={`transition-transform duration-300 ${
                          animatedProducts.has(index) ? "scale-110 animate-pulse" : "group-hover:scale-110"
                        }`}
                      >
                        {product.icon}
                      </div>
                    </div>
                    <h3
                      className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
                        animatedProducts.has(index) ? "text-sky-600" : "group-hover:text-sky-600"
                      }`}
                    >
                      {product.title}
                    </h3>
                    <p
                      className={`text-gray-600 mb-6 text-base leading-relaxed transition-all duration-300 ${
                        animatedProducts.has(index) ? "text-gray-700" : "group-hover:text-gray-700"
                      }`}
                    >
                      {product.description}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {product.features.slice(0, 3).map((feature, i) => (
                        <li
                          key={i}
                          className={`flex items-center text-sm text-gray-600 transition-all duration-300 hover:text-gray-800 ${
                            index % 2 === 0 ? "justify-end" : "justify-start"
                          }`}
                        >
                          {index % 2 === 0 && <span className="mr-3">{feature}</span>}
                          <div
                            className={`w-2 h-2 bg-gradient-to-r ${product.color} rounded-full transition-all duration-300 ${
                              animatedProducts.has(index) ? "scale-150 animate-ping" : "hover:scale-150"
                            } ${index % 2 === 0 ? "order-last" : "mr-3"}`}
                          />
                          {index % 2 !== 0 && <span>{feature}</span>}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`bg-gradient-to-r ${product.color} text-white transition-all duration-300 group/btn ${
                        animatedProducts.has(index)
                          ? "scale-105 shadow-lg animate-pulse"
                          : "hover:scale-105 hover:shadow-lg"
                      }`}
                    >
                      <span
                        className={`transition-transform duration-300 ${
                          animatedProducts.has(index) ? "translate-x-1" : "group-hover/btn:translate-x-1"
                        }`}
                      >
                        Explore Demo
                      </span>
                      <ArrowRight
                        className={`ml-2 h-4 w-4 transition-transform duration-300 ${
                          animatedProducts.has(index) ? "translate-x-2" : "group-hover/btn:translate-x-2"
                        }`}
                      />
                    </Button>
                  </div>
                </div>

                {/* Enhanced Image Slideshow - Much Larger */}
                <div className="w-7/12">
                  <div
                    className={`relative rounded-2xl overflow-hidden shadow-2xl border transition-all duration-700 ${
                      animatedProducts.has(index)
                        ? "shadow-2xl scale-105 -rotate-1"
                        : "group hover:shadow-2xl hover:scale-105"
                    }`}
                  >
                    {/* Main Image Display */}
                    <div className="relative h-fit lg:h-[fit] overflow-hidden bg-white">
                      <img
                        src={product.images[currentImageIndex[index] || 0] || "/placeholder.svg"}
                        alt={product.imageLabels[currentImageIndex[index] || 0]}
                        className={`w-full h-full object-contain transition-all duration-700 ${
                          animatedProducts.has(index) ? "scale-110" : ""
                        }`}
                      />

                      {/* Navigation Arrows */}
                      <button
                        onClick={() => prevImage(index)}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 z-10"
                      >
                        <ChevronLeft className="h-5 w-5 text-gray-800" />
                      </button>

                      <button
                        onClick={() => nextImage(index)}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 z-10"
                      >
                        <ChevronRight className="h-5 w-5 text-gray-800" />
                      </button>

                      {/* Image Label */}
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg hover:opacity-0 transition-all duration-300">
                        <span className="text-sm font-semibold text-gray-800">
                          {product.imageLabels[currentImageIndex[index] || 0]}
                        </span>
                      </div>

                      {/* Image Counter */}
                      <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1">
                        <span className="text-white text-sm font-bold">
                          {(currentImageIndex[index] || 0) + 1} / {product.images.length}
                        </span>
                      </div>

                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(180deg);
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes countUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-float {
          animation: float infinite ease-in-out;
        }

        .animate-slideInUp {
          animation: slideInUp 0.8s ease-out both;
        }

        .animate-countUp {
          animation: countUp 0.8s ease-out both;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}
