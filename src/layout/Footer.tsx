"use client";
/* eslint-disable */

import Link from "next/link";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Github,
  ArrowUp,
  Mail,
  Phone,
  Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { scrollToSection } from "@/utils/scrollToSection";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white text-gray-800 border-t border-gray-200 flex justify-center">
      <div className="container px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <Image
                src="/Logo-footer.png"
                alt="AI.DECE Logo"
                width={150}
                height={150}
                className="w-full object-contain"
              />
            </Link>
            <p className="text-gray-600 max-w-xs text-sm">
              Transforming financial operations with cutting-edge AI solutions
              for businesses of all sizes.
            </p>
            <div className="flex space-x-4">
              <Link
                href="https://facebook.com"
                className="text-gray-500 hover:text-sky-600 transition-colors duration-300 hover:scale-110 transform"
              >
                <Facebook size={20} />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                href="https://youtube.com"
                className="text-gray-500 hover:text-sky-600 transition-colors duration-300 hover:scale-110 transform"
              >
                <Youtube size={20} />
                <span className="sr-only">Youtube</span>
              </Link>
              <Link
                href="https://www.instagram.com/ai.dece?igsh=ajN1bDVyeGVtZjZw"
                className="text-gray-500 hover:text-sky-600 transition-colors duration-300 hover:scale-110 transform"
              >
                <Instagram size={20} />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-6 relative">
              <span className="relative z-10">Solutions</span>
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-gradient-to-r from-sky-500 to-violet-500 rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection("product-0", 100)}
                  className="text-gray-600 hover:text-sky-600 transition-colors duration-300 hover:translate-x-1 inline-block"
                >
                  AI Reporting
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("product-1", 100)}
                  className="text-gray-600 hover:text-sky-600 transition-colors duration-300 hover:translate-x-1 inline-block"
                >
                  AI Document Mastering
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("product-2", 100)}
                  className="text-gray-600 hover:text-sky-600 transition-colors duration-300 hover:translate-x-1 inline-block"
                >
                  AI Document Reading
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("product-3", 100)}
                  className="text-gray-600 hover:text-sky-600 transition-colors duration-300 hover:translate-x-1 inline-block"
                >
                  Grobotik Chatbot
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("product-4", 100)}
                  className="text-gray-600 hover:text-sky-600 transition-colors duration-300 hover:translate-x-1 inline-block"
                >
                  AI Voice Agent
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-6 relative">
              <span className="relative z-10">Company</span>
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-gradient-to-r from-sky-500 to-violet-500 rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-gray-600 hover:text-sky-600 transition-colors duration-300 hover:translate-x-1 inline-block"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("products")}
                  className="text-gray-600 hover:text-sky-600 transition-colors duration-300 hover:translate-x-1 inline-block"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("difference")}
                  className="text-gray-600 hover:text-sky-600 transition-colors duration-300 hover:translate-x-1 inline-block"
                >
                  Why Choose Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-600 hover:text-sky-600 transition-colors duration-300 hover:translate-x-1 inline-block"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-6 relative">
              <span className="relative z-10">Join Us</span>
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-gradient-to-r from-sky-500 to-violet-500 rounded-full"></span>
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Ready to transform your business with AI? Get in touch with our
              team to discover how we can help you achieve your goals.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-600">
                <div className="bg-gradient-to-r from-sky-500 to-violet-500 text-white rounded-full p-2">
                  <Mail className="h-4 w-4" />
                </div>
                <span className="text-sm">admin@aidece.com</span>
              </div>

              <div className="flex items-center gap-3 text-gray-600">
                <div className="bg-gradient-to-r from-sky-500 to-violet-500 text-white rounded-full p-2">
                  <Phone className="h-4 w-4" />
                </div>
                <span className="text-sm">+62 822-3836-6883</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <a
                href="https://api.whatsapp.com/send/?phone=6282238366883&text&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:cursor-pointer"
              >
                <Button className="w-full bg-gradient-to-r hover:cursor-pointer from-sky-500 to-violet-500 text-white transition-all duration-300 hover:scale-105">
                  Contact Us
                </Button>
              </a>

              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                className="w-full border-sky-200 hover:border-sky-500 text-sky-700 hover:text-sky-800 transition-all duration-300 hover:scale-105"
              >
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} AI.DECE. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0"></div>
        </div>
      </div>

      {/* Floating action buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-4">
        <button
          onClick={scrollToTop}
          className="bg-gradient-to-r from-sky-500 to-violet-500 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          aria-label="Back to top"
        >
          <ArrowUp size={20} />
        </button>

        <a
          href="https://wa.me/6282238366883"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          aria-label="Chat on WhatsApp"
        >
          <svg
            viewBox="0 0 32 32"
            className="h-5 w-5"
            role="img"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M19.11 17.17c-.31-.15-1.83-.9-2.12-1s-.5-.15-.71.15-.81 1-1 1.2-.37.23-.68.08a8.65 8.65 0 0 1-2.55-1.57 9.6 9.6 0 0 1-1.78-2.21c-.19-.32 0-.49.14-.64s.32-.37.48-.55.31-.31.46-.52a.59.59 0 0 0 0-.57c-.08-.15-.71-1.7-1-2.33s-.54-.53-.71-.54h-.61a1.2 1.2 0 0 0-.87.41A3.65 3.65 0 0 0 7 12.64a6.37 6.37 0 0 0 1.32 3.34 14.6 14.6 0 0 0 5.68 5.05 6.44 6.44 0 0 0 3.07.98 3.7 3.7 0 0 0 2.44-1.1 3 3 0 0 0 .85-2.12c0-.35-.11-.54-.25-.61zM16.03 4a12 12 0 0 0-10.22 18.42L4 28l5.72-1.81A12 12 0 1 0 16.03 4zm0 22a10 10 0 0 1-5.09-1.38l-.37-.22-3.39 1.07 1.1-3.29-.24-.38A10 10 0 1 1 26.03 16a10 10 0 0 1-10 10z"
            />
          </svg>
        </a>

        <a
          href="mailto:admin@aidece.com"
          className="bg-sky-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          aria-label="Send email"
        >
          <Mail size={20} />
        </a>
      </div>
    </footer>
  );
}
