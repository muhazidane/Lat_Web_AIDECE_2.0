"use client"

import { useEffect, useState, useRef } from "react"
import { BarChart3, Bot, Headphones, FileText, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ProductsSection() {
  const [inView, setInView] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const products = [
    {
      icon: <BarChart3 className="h-12 w-12" />,
      title: "AI Financial Analysis Platform",
      description:
        "Advanced financial analytics powered by machine learning algorithms that provide real-time insights, predictive forecasting, and automated reporting for better financial decision-making.",
      image: "/placeholder.svg?height=400&width=600",
      features: [
        "Real-time financial data processing",
        "Predictive analytics and forecasting",
        "Automated risk assessment",
        "Custom dashboard creation",
        "Integration with existing systems",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Bot className="h-12 w-12" />,
      title: "Intelligent Chatbot Solutions",
      description:
        "Smart conversational AI that understands financial queries, provides instant support, and guides customers through complex financial processes with natural language understanding.",
      image: "/placeholder.svg?height=400&width=600",
      features: [
        "Natural language processing",
        "24/7 customer support",
        "Multi-language support",
        "Integration with CRM systems",
        "Continuous learning capabilities",
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Headphones className="h-12 w-12" />,
      title: "Voice Agent Technology",
      description:
        "Sophisticated voice AI that handles customer calls, processes requests, and provides personalized financial advice through natural speech recognition and generation.",
      image: "/placeholder.svg?height=400&width=600",
      features: [
        "Advanced speech recognition",
        "Natural voice synthesis",
        "Call routing and management",
        "Sentiment analysis",
        "Real-time transcription",
      ],
      color: "from-green-500 to-teal-500",
    },
    {
      icon: <FileText className="h-12 w-12" />,
      title: "Automated Financial Reporting",
      description:
        "Intelligent document processing and report generation that transforms raw financial data into comprehensive, actionable reports with minimal human intervention.",
      image: "/placeholder.svg?height=400&width=600",
      features: [
        "Automated data extraction",
        "Custom report templates",
        "Regulatory compliance checks",
        "Multi-format export options",
        "Scheduled report delivery",
      ],
      color: "from-orange-500 to-red-500",
    },
  ]

  return (
    <section ref={sectionRef} id="products" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent">Products</span>
          </h2>
          <p className="text-gray-600 md:text-xl">
            Comprehensive AI solutions designed to transform your financial operations and enhance customer experiences.
          </p>
        </div>

        {/* Timeline Style */}
        <div className="relative max-w-6xl mx-auto">
          {/* Animated timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-sky-500 to-violet-500 rounded-full overflow-hidden">
            <div
              className={`w-full bg-white transition-all duration-2000 delay-500 ${inView ? "h-0" : "h-full"}`}
            ></div>
          </div>

          <div className="space-y-16">
            {products.map((product, index) => (
              <div
                key={index}
                className={`flex items-center gap-8 transition-all duration-800 ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                } ${
                  inView
                    ? "opacity-100 translate-x-0"
                    : `opacity-0 ${index % 2 === 0 ? "-translate-x-10" : "translate-x-10"}`
                }`}
                style={{ transitionDelay: `${index * 200 + 600}ms` }}
              >
                {/* Animated timeline dot */}
                <div
                  className={`absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white border-4 border-sky-500 rounded-full z-10 transition-all duration-500 hover:scale-150 hover:border-violet-500 ${
                    inView ? "animate-bounce" : ""
                  }`}
                  style={{
                    animationDelay: `${index * 300 + 800}ms`,
                    animationDuration: "1s",
                    animationIterationCount: "3",
                  }}
                ></div>

                {/* Content with enhanced animations */}
                <div className={`w-5/12 ${index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:rotate-1 group">
                    <div
                      className={`bg-gradient-to-r ${product.color} text-white rounded-full w-16 h-16 flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 ${
                        index % 2 === 0 ? "ml-auto" : ""
                      }`}
                    >
                      <div className="transition-transform duration-300 group-hover:scale-110">{product.icon}</div>
                    </div>
                    <h3 className="text-xl font-bold mb-3 transition-colors duration-300 group-hover:text-sky-600">
                      {product.title}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm transition-all duration-300 group-hover:text-gray-700">
                      {product.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {product.features.slice(0, 3).map((feature, i) => (
                        <li
                          key={i}
                          className={`flex items-center text-sm text-gray-600 transition-all duration-300 hover:text-gray-800 ${
                            index % 2 === 0 ? "justify-end" : "justify-start"
                          }`}
                        >
                          {index % 2 === 0 && <span className="mr-3">{feature}</span>}
                          <div
                            className={`w-2 h-2 bg-gradient-to-r ${product.color} rounded-full transition-all duration-300 hover:scale-150 ${
                              index % 2 === 0 ? "order-last" : "mr-3"
                            }`}
                          ></div>
                          {index % 2 !== 0 && <span>{feature}</span>}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`bg-gradient-to-r ${product.color} text-white transition-all duration-300 hover:scale-105 hover:shadow-lg group`}
                    >
                      <span className="transition-transform duration-300 group-hover:translate-x-1">Explore</span>
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                    </Button>
                  </div>
                </div>

                {/* Image with parallax effect */}
                <div className="w-5/12">
                  <div className="relative rounded-2xl overflow-hidden shadow-lg group hover:shadow-2xl transition-all duration-500">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.title}
                      className="w-full h-64 object-cover transition-all duration-700 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-20 group-hover:opacity-40 transition-opacity duration-500`}
                    ></div>

                    {/* Floating elements */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {[...Array(4)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-3 h-3 bg-white rounded-full animate-float"
                          style={{
                            left: `${15 + i * 20}%`,
                            top: `${20 + (i % 2) * 50}%`,
                            animationDelay: `${i * 0.3}s`,
                            animationDuration: `${2.5 + i * 0.2}s`,
                          }}
                        />
                      ))}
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
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }

        .animate-float {
          animation: float infinite ease-in-out;
        }
      `}</style>
    </section>
  )
}
