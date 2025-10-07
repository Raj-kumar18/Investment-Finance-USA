import Header from "../components/Header";
import Footer from "../components/Footer";
import { Mail } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* Centered Hero / Contact Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-400 text-white flex-1 flex items-center justify-center py-24 px-6 overflow-hidden">
        {/* Decorative SVGs */}
        <svg
          className="absolute top-0 left-0 w-72 h-72 opacity-20 animate-spin-slow"
          viewBox="0 0 200 200"
        >
          <circle cx="100" cy="100" r="100" fill="white" />
        </svg>
        <svg
          className="absolute bottom-0 right-0 w-72 h-72 opacity-20 animate-pulse"
          viewBox="0 0 200 200"
        >
          <rect width="200" height="200" rx="100" fill="white" />
        </svg>

        {/* Content */}
        <div className="text-center z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            For any inquiries, collaboration, or investment questions, feel free to reach out to us directly via email.
          </p>

          {/* Email Card */}
          <a
            href="mailto:harryhyu45@gmail.com"
            className="inline-flex items-center space-x-3 bg-white text-blue-700 px-8 py-4 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            <Mail size={28} />
            <span className="text-lg font-semibold">harryhyu45@gmail.com</span>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
