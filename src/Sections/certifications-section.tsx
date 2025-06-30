"use client"

import { useInView } from "@/hooks/use-in-view"
import { useMemo } from "react"

function generateStarPositions() {
  return Array.from({ length: 35 }).map((_, i) => ({
    left: `${i < 20 ? 30 + Math.random() * 40 : 10 + Math.random() * 80}%`,
    top: `${i < 20 ? 25 + Math.random() * 50 : 5 + Math.random() * 90}%`,
    delay: `${Math.random() * 4}s`,
    duration: `${3 + Math.random() * 2}s`,
  }))
}

function generateOrbitalPositions(count: number) {
  return Array.from({ length: count }).map(() => ({
    left: `${-20 + Math.random() * 140}%`,
    top: `${-20 + Math.random() * 140}%`,
  }))
}

function generateParticleDurations(count: number) {
  return Array.from({ length: count }).map(() =>
    Array.from({ length: 6 }).map(() => `${2.5 + Math.random() * 1}s`)
  )
}

// Variation 3: Constellation Pattern Layout
export default function CertificationsSimple3() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  const institutions = [
    {
      name: "AI Labs",
      logo: "/certifications/aiLabs-certifications.png",
      position: "top-6 left-12 md:top-8 md:left-20 lg:top-12 lg:left-28",
      delay: "0ms",
      rotation: "rotate-6",
    },
    {
      name: "BNSP Indonesia",
      logo: "/certifications/bnsp-certifications.png",
      position: "top-8 right-8 md:top-12 md:right-16 lg:top-16 lg:right-24",
      delay: "200ms",
      rotation: "-rotate-12",
    },
    {
      name: "C++ Institute",
      logo: "/certifications/c++-certifications.png",
      position: "top-20 left-1/2 transform -translate-x-1/2 md:top-24 md:left-1/2 lg:top-28 lg:left-1/2",
      delay: "400ms",
      rotation: "rotate-3",
    },
    {
      name: "Python Institute",
      logo: "/certifications/pythonInstitute-certifications.png",
      position: "bottom-20 right-12 md:bottom-24 md:right-20 lg:bottom-28 lg:right-28",
      delay: "600ms",
      rotation: "-rotate-8",
    },
    {
      name: "Suzhou University",
      logo: "/certifications/suzhou-certifications.webp",
      position: "bottom-16 left-8 md:bottom-20 md:left-16 lg:bottom-24 lg:left-24",
      delay: "800ms",
      rotation: "rotate-4",
    },
  ]

  const starData = useMemo(generateStarPositions, [])
  const orbitalData = useMemo(
    () => generateOrbitalPositions(institutions.length),
    [institutions.length]
  )
  const particleDurations = useMemo(
    () => generateParticleDurations(institutions.length),
    [institutions.length]
  )

  return (
    <section ref={ref} className="py-20 bg-black text-white overflow-hidden flex justify-center">
      <div className="container px-4 md:px-6">
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
        </div>

        {/* Constellation Pattern - Better balanced layout */}
        <div className="relative h-96 md:h-[450px] lg:h-[600px] max-w-7xl mx-auto mb-16">
          {/* Background constellation effect with floating animation - more concentrated in center */}
          <div className="absolute inset-0">
            {starData.map((star, i) => (
              <div
                key={i}
                className={`absolute w-1 h-1 md:w-2 md:h-2 bg-gradient-to-r from-sky-400 to-violet-400 rounded-full transition-all duration-2000 ${
                  inView ? "opacity-40 animate-float" : "opacity-0"
                }`}
                style={{
                  left: star.left,
                  top: star.top,
                  animationDelay: star.delay,
                  animationDuration: star.duration,
                }}
              />
            ))}
          </div>

          {/* Enhanced connecting lines radiating from center */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
              <radialGradient id="radialGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#0ea5e9" />
              </radialGradient>
            </defs>

            {/* Central web of connections - adjusted for better balance */}
            <path
              d="M 350 250 L 180 120 M 350 250 L 520 140 M 350 250 L 350 100 M 350 250 L 520 350 M 350 250 L 140 320"
              stroke="url(#lineGradient)"
              strokeWidth="1"
              fill="none"
              className={`transition-all duration-3000 ${inView ? "opacity-25" : "opacity-0"}`}
              strokeDasharray="4,6"
            />

            {/* Curved orbital paths around center */}
            <circle
              cx="350"
              cy="250"
              r="90"
              stroke="url(#radialGradient)"
              strokeWidth="1"
              fill="none"
              className={`transition-all duration-3000 delay-500 ${inView ? "opacity-20" : "opacity-0"}`}
              strokeDasharray="8,4"
            />
            <circle
              cx="350"
              cy="250"
              r="140"
              stroke="url(#radialGradient)"
              strokeWidth="1"
              fill="none"
              className={`transition-all duration-3000 delay-1000 ${inView ? "opacity-15" : "opacity-0"}`}
              strokeDasharray="6,8"
            />

            {/* Connecting arcs between logos - adjusted for new positions */}
            <path
              d="M 180 120 Q 350 180 520 140"
              stroke="url(#lineGradient)"
              strokeWidth="1"
              fill="none"
              className={`transition-all duration-3000 delay-700 ${inView ? "opacity-30" : "opacity-0"}`}
              strokeDasharray="5,5"
            />
            <path
              d="M 140 320 Q 350 300 520 350"
              stroke="url(#lineGradient)"
              strokeWidth="1"
              fill="none"
              className={`transition-all duration-3000 delay-900 ${inView ? "opacity-30" : "opacity-0"}`}
              strokeDasharray="3,7"
            />
          </svg>

          {/* Institution logos - 150% bigger with better symmetrical balance */}
          {institutions.map((institution, index) => (
            <div
              key={index}
              className={`absolute ${institution.position} transition-all duration-1000 ${
                inView ? `opacity-100 scale-100 ${institution.rotation}` : "opacity-0 scale-75 rotate-0"
              }`}
              style={{ transitionDelay: institution.delay }}
            >
              <div className="relative group">
                {/* Enhanced glow effect - bigger for larger logos */}
                <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-violet-500 rounded-xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />

                {/* Logo container - 150% bigger */}
                <div className="relative bg-white rounded-xl p-4 md:p-6 lg:p-8 shadow-2xl border border-gray-800 hover:border-sky-500 transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-3 group-hover:rotate-2">
                  <img
                    src={institution.logo || "/placeholder.svg"}
                    alt={institution.name}
                    className="w-36 h-24 md:w-48 md:h-30 lg:w-60 lg:h-36 object-contain group-hover:brightness-110 transition-all duration-300"
                  />
                </div>

                {/* Connection lines pointing toward center */}
                <div
                  className={`absolute top-1/2 left-1/2 w-px bg-gradient-to-b from-sky-500 to-violet-500 transform -translate-x-1/2 origin-top transition-all duration-1000 ${
                    inView ? "opacity-40 scale-y-100" : "opacity-0 scale-y-0"
                  }`}
                  style={{
                    height: `${30 + index * 10}px`,
                    transform: `translateX(-50%) rotate(${index % 2 === 0 ? 15 : -15}deg)`,
                    transitionDelay: `${Number.parseInt(institution.delay) + 500}ms`,
                  }}
                />

                {/* Floating particles around logos - adjusted for bigger logos */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className={`absolute w-1.5 h-1.5 bg-sky-400 rounded-full transition-all duration-1000 ${
                        inView ? "opacity-60 animate-float" : "opacity-0"
                      }`}
                      style={{
                        left: `${15 + i * 12}%`,
                        top: `${8 + i * 15}%`,
                        animationDelay: `${i * 0.4 + Number.parseInt(institution.delay) / 1000}s`,
                        animationDuration: particleDurations[index][i],
                      }}
                    />
                  ))}
                </div>

                {/* Orbital elements around each logo - bigger */}
                <div
                  className={`absolute w-3 h-3 bg-violet-400 rounded-full transition-all duration-1000 ${
                    inView ? "opacity-40 animate-spin-slow" : "opacity-0"
                  }`}
                  style={{
                    left: orbitalData[index].left,
                    top: orbitalData[index].top,
                    animationDelay: `${Number.parseInt(institution.delay) / 1000}s`,
                  }}
                />
              </div>
            </div>
          ))}

          {/* Central focal point cluster - adjusted for larger container */}
          <div
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 md:w-6 md:h-6 bg-gradient-to-r from-sky-500 to-violet-500 rounded-full transition-all duration-1000 delay-1000 ${
              inView ? "opacity-100 scale-100 animate-pulse" : "opacity-0 scale-0"
            }`}
          />

          {/* Additional center elements for density */}
          <div
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 translate-x-5 translate-y-4 w-4 h-4 bg-gradient-to-r from-violet-500 to-sky-500 rounded-full transition-all duration-1000 delay-1200 ${
              inView ? "opacity-70 scale-100 animate-pulse" : "opacity-0 scale-0"
            }`}
          />
          <div
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -translate-x-4 -translate-y-5 w-3 h-3 bg-gradient-to-r from-sky-400 to-violet-400 rounded-full transition-all duration-1000 delay-1400 ${
              inView ? "opacity-60 scale-100 animate-pulse" : "opacity-0 scale-0"
            }`}
          />
          <div
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 translate-x-3 -translate-y-6 w-3 h-3 bg-gradient-to-r from-violet-400 to-sky-400 rounded-full transition-all duration-1000 delay-1600 ${
              inView ? "opacity-50 scale-100 animate-pulse" : "opacity-0 scale-0"
            }`}
          />

          {/* Concentric orbital rings centered - adjusted for larger container */}
          <div
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 border border-sky-500/20 rounded-full transition-all duration-2000 delay-1200 ${
              inView ? "opacity-100 scale-100 animate-spin-slow" : "opacity-0 scale-50"
            }`}
          />
          <div
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 border border-violet-500/15 rounded-full transition-all duration-3000 delay-1400 ${
              inView ? "opacity-100 scale-100 animate-spin-reverse" : "opacity-0 scale-50"
            }`}
          />
          <div
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] border border-sky-500/10 rounded-full transition-all duration-4000 delay-1600 ${
              inView ? "opacity-100 scale-100 animate-spin-slow" : "opacity-0 scale-50"
            }`}
          />

          {/* Central energy burst effect - bigger */}
          <div
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 bg-gradient-radial from-sky-500/20 via-violet-500/10 to-transparent rounded-full transition-all duration-2000 delay-1800 ${
              inView ? "opacity-100 scale-100 animate-pulse" : "opacity-0 scale-0"
            }`}
          />
        </div>

        {/* Description Paragraph */}
        <div
          className={`max-w-4xl mx-auto text-center transition-all duration-1000 delay-1600 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-base md:text-lg leading-relaxed text-gray-300">
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent font-semibold">
              Our team consists of internationally certified professionals
            </span>{" "}
            with expertise in{" "}
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent font-semibold">
              Artificial Intelligence, Cyber Security, and Software Engineering.
            </span>{" "}
            We proudly hold{" "}
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent font-semibold">
              AI certifications from reputable institutions in China and Malaysia
            </span>
            , as well as{" "}
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent font-semibold">
              official BNSP certifications from Indonesia
            </span>{" "}
            in cyber security and software development. These certifications reflect our{" "}
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent font-semibold">
              commitment to delivering high-quality, secure, and globally standardized technology solutions.
            </span>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-12px) translateX(8px) rotate(2deg);
          }
          50% {
            transform: translateY(-6px) translateX(-6px) rotate(-1deg);
          }
          75% {
            transform: translateY(-18px) translateX(4px) rotate(1deg);
          }
        }

        @keyframes spin-slow {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes spin-reverse {
          from {
            transform: translate(-50%, -50%) rotate(360deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(0deg);
          }
        }

        .animate-float {
          animation: float infinite ease-in-out;
        }

        .animate-spin-slow {
          animation: spin-slow 25s linear infinite;
        }

        .animate-spin-reverse {
          animation: spin-reverse 35s linear infinite;
        }

        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </section>
  )
}
