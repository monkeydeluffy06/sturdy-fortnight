"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#081B29]/90 backdrop-blur-md border-b border-gray-800 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/terrabuild-logo.png"
            alt="Terrabuild Logo"
            width={60}
            height={60}
            priority
          />

          <div>
            <h1 className="text-2xl font-bold text-[#D4AF37]">
              TERRABUILD
            </h1>

            <p className="text-xs text-gray-400">
              Building the Future. Together.
            </p>
          </div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-white">
          <li><a href="#" className="hover:text-[#D4AF37]">Home</a></li>
          <li><a href="#about" className="hover:text-[#D4AF37]">About</a></li>
          <li><a href="#services" className="hover:text-[#D4AF37]">Services</a></li>
          <li><a href="#projects" className="hover:text-[#D4AF37]">Projects</a></li>
          <li><a href="#contact" className="hover:text-[#D4AF37]">Contact</a></li>
        </ul>

        {/* Desktop Button */}
        <button className="hidden md:block bg-[#D4AF37] text-[#081B29] px-5 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition">
          Request Quote
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <X size={30} className="text-white" />
          ) : (
            <Menu size={30} className="text-white" />
          )}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-[#081B29] border-t border-gray-700">
          <ul className="flex flex-col items-center py-6 space-y-6 text-white">

            <li>
              <a href="#" onClick={() => setMenuOpen(false)}>
                Home
              </a>
            </li>

            <li>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About
              </a>
            </li>

            <li>
              <a href="#services" onClick={() => setMenuOpen(false)}>
                Services
              </a>
            </li>

            <li>
              <a href="#projects" onClick={() => setMenuOpen(false)}>
                Projects
              </a>
            </li>

            <li>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </li>

            <li>
              <button className="bg-[#D4AF37] text-[#081B29] px-5 py-2 rounded-lg font-semibold">
                Request Quote
              </button>
            </li>

          </ul>
        </div>
      )}
    </nav>
  );
}