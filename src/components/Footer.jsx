import { Link } from "react-router-dom";
import { Linkedin, Twitter, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-600 to-blue-500 text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {/* Logo / Brand */}
        <div className="flex flex-col items-start space-y-4">
          <h1 className="text-2xl font-bold text-white">
            Investment <span className="text-yellow-400">& Finance USA</span>
          </h1>
          <p className="text-gray-200 text-sm">
            Helping you grow your wealth with trusted insights and expert guidance.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col space-y-2">
          <h3 className="font-semibold text-lg mb-2">Quick Links</h3>
          <Link to="/" className="hover:text-yellow-400 transition">Home</Link>
          <Link to="/assets" className="hover:text-yellow-400 transition">Assets</Link>
          <Link to="/services" className="hover:text-yellow-400 transition">Services</Link>
          <Link to="/contact" className="hover:text-yellow-400 transition">Contact Us</Link>
        </div>

        {/* Social / Contact */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-semibold text-lg mb-2">Connect with Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-yellow-400 transition"><Linkedin /></a>
            <a href="#" className="hover:text-yellow-400 transition"><Twitter /></a>
            <a href="#" className="hover:text-yellow-400 transition"><Instagram /></a>
            <a href="#" className="hover:text-yellow-400 transition"><Facebook /></a>
          </div>
          <p className="text-gray-200 text-sm mt-2">
            © 2025 Investment & Finance USA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
