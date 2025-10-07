import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // Hamburger & close icons

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <Link to="/" className="text-2xl font-extrabold text-blue-700">
          Investment<span className="text-blue-500"> & Finance USA</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <Link
            to="/"
            className="relative group hover:text-blue-600 transition"
          >
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link
            to="/assets"
            className="relative group hover:text-blue-600 transition"
          >
            Assets
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link
            to="/services"
            className="relative group hover:text-blue-600 transition"
          >
            Services
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link
            to="/contact"
            className="relative group hover:text-blue-600 transition"
          >
            Contact Us
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
          </Link>
        </nav>

        {/* CTA Button (Desktop) */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-5 py-2 rounded-lg shadow-md hover:shadow-lg transition"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700 focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <nav className="flex flex-col space-y-4 px-6 py-4 text-gray-700 font-medium">
            <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-blue-600">
              Home
            </Link>
            <Link to="/assets" onClick={() => setIsOpen(false)} className="hover:text-blue-600">
              Assets
            </Link>
            <Link to="/services" onClick={() => setIsOpen(false)} className="hover:text-blue-600">
              Services
            </Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="hover:text-blue-600">
              Contact Us
            </Link>
            <Link
              to="/get-started"
              onClick={() => setIsOpen(false)}
              className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-5 py-2 rounded-lg text-center shadow-md hover:shadow-lg transition"
            >
              Get Started
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
