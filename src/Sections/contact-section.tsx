"use client";
/* eslint-disable */

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

export default function ContactSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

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

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Information */}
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

          {/* Contact Form */}
          <div
            className={`bg-white rounded-xl p-8 shadow-lg border border-gray-100 transition-all duration-1000 delay-400 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>
            <form className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Ivan Sitanaya"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="ivan@gmail.com"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium mb-2"
                  >
                    Company Name *
                  </label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    placeholder="Your Company"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium mb-2"
                  >
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+62 812 3456 7890"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your needs and how we can help..."
                  rows={5}
                />
              </div>

              <Button
                type="button"
                onClick={() => {
                  const { name, email, company, message, phone } = formData;

                  if (!name || !email || !company || !message) {
                    alert("Mohon lengkapi semua bidang yang wajib diisi.");
                    return;
                  }

                  if (phone && !/^\+?[0-9\s-]+$/.test(phone)) {
                    alert("Nomor telepon tidak valid.");
                    return;
                  }

                  if (!/\S+@\S+\.\S+/.test(email)) {
                    alert("Alamat email tidak valid.");
                    return;
                  }

                  if (message.length < 10) {
                    alert("Pesan harus berisi minimal 10 karakter.");
                    return;
                  }

                  const finalPhone = phone || "Not provided";

                  const subject = encodeURIComponent("Request for Demo");
                  const body = encodeURIComponent(
                    `Hi AI.DECE Team,\n\nI would like to request a demo. Here are some details:\n- Name: ${name}\n- Email: ${email}\n- Company: ${company}\n- Phone: ${finalPhone}\n- Message: ${message}\n\nThank you.`
                  );

                  window.location.href = `mailto:admin@aidece.com?subject=${subject}&body=${body}`;

                  // Kosongkan form setelah kirim
                  setFormData({
                    name: "",
                    email: "",
                    company: "",
                    phone: "",
                    message: "",
                  });
                }}
                className="w-full h-12 bg-gradient-to-r from-sky-500 to-violet-500 hover:from-sky-600 hover:to-violet-600 text-white py-3 hover:scale-[1.02] transition-transform duration-300"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
