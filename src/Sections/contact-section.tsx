"use client";
/* eslint-disable */

import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

export default function ContactSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Visit Us",
      details: [
        "Ruko Victorian Blok CC06, Jalan Bintaro Utama Sektor 3A, Kel. Pondok Karya, Kec. Pondok Aren - Tangerang Selatan, Indonesia",
      ],
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Call Us",
      details: ["+62 822-3836-6883"],
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email Us",
      details: ["admin@aidece.com"],
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Business Hours",
      details: ["Mon - Fri: 9:00 AM - 5:00 PM"],
    },
  ];

  return (
    <section
      ref={ref}
      id="contact"
      className="py-20 bg-white flex justify-center"
    >
      <div className="container px-4 md:px-6">
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
            Get in{" "}
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent animate-gradient">
              Touch
            </span>
          </h2>
          <p className="text-gray-600 md:text-xl">
            Ready to transform your financial operations? Let's discuss how
            AI.DECE can help your business grow.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div
            className={`space-y-8 transition-all duration-1000 delay-200 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div>
              <h3 className="text-2xl font-bold mb-6">
                Let's Start a Conversation
              </h3>
              <p className="text-gray-600 mb-8">
                Our team of experts is ready to help you discover how AI can
                revolutionize your financial processes. Reach out to us through
                any of the channels below.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 ${
                    inView
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-10"
                  }`}
                  style={{
                    transitionDelay: `${index * 100 + 300}ms`,
                    transitionDuration: "700ms",
                  }}
                >
                  <div className="bg-gradient-to-r from-sky-500 to-violet-500 text-white rounded-full w-12 h-12 flex items-center justify-center mb-4">
                    {info.icon}
                  </div>
                  <h4 className="font-semibold mb-2">{info.title}</h4>
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-gray-600 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <div
              className={`bg-gradient-to-r from-sky-500 to-violet-500 text-white rounded-xl p-6 transition-all duration-1000 delay-700 ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <h4 className="font-semibold mb-2">Need Immediate Assistance?</h4>
              <p className="text-sky-100 mb-4">
                Our support team is available to help with any question.
              </p>
              <a href="https://api.whatsapp.com/send/?phone=6282238366883&text&type=phone_number&app_absent=0">
                <Button
                  variant="secondary"
                  className="bg-white text-sky-600 hover:bg-gray-100 hover:scale-105 transition-transform duration-300"
                >
                  Contact Support
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
