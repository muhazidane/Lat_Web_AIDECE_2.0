"use client"

export default function CertificationsSection() {
  const certifications = [
    {
      name: "ISO 27001",
      institution: "Suzhou Industrial Park Institute of Vocational Technology",
      logo: "/certifications/suzhou-certifications.webp",
      description: "Information Security Management",
    },
    {
      name: "Python Certified Entry-Level Programmer (PCEP)",
      institution: "Python Institute",
      logo: "/certifications/pythonInstitute-certifications.png",
      description: "Security & Availability",
    },
    {
      name: "SOC 2 Type II",
      institution: "Badan Nasional Sertifikasi Profesi",
      logo: "/certifications/bnsp-certifications.png",
      description: "Payment Card Industry Compliance",
    },
    {
      name: "C++ Certified Associate Programmer",
      institution: "C++ Institute",
      logo: "/certifications/c++-certifications.png",
      description: "Data Protection Regulation",
    },
    {
      name: "ISO 9001",
      institution: "AI Labs",
      logo: "/certifications/aiLabs-certifications.png",
      description: "Quality Management Systems",
    },
  ]

  return (
    <section className="py-20 bg-gray-50 flex justify-center">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
          <p className="text-gray-600 md:text-xl">
            Trusted by industry leaders and certified by top institutions worldwide
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white rounded-xl w-48 p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="text-center">
                <img
                  src={cert.logo || "/placeholder.svg"}
                  alt={cert.name}
                  className="w-full h-24 object-contain mb-4 group-hover:scale-110 transition-transform duration-300"
                />
                <h3 className="font-semibold text-sm mb-2">{cert.name}</h3>
                <p className="text-xs text-gray-500">{cert.institution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
