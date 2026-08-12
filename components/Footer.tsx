import { Phone, Mail } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#06131F] text-white pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Company */}
        <div>
          <h2 className="text-3xl font-bold text-[#D4AF37]">
            TERRABUILD
          </h2>

          <p className="mt-4 text-gray-400">
            Building the Future. Together.
          </p>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-[#D4AF37]">
            Services
          </h3>

          <ul className="space-y-2 text-gray-400">
            <li>Residential Construction</li>
            <li>Commercial Buildings</li>
            <li>Civil Engineering</li>
            <li>Project Management</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-[#D4AF37]">
            Contact
          </h3>

          <div className="space-y-3 text-gray-400">

            <div className="flex items-center gap-2">
              <Phone size={18}/>
              <span>+254 729 340 481</span>
            </div>

            <div className="flex items-center gap-2">
              <Mail size={18}/>
              <span>info@terrabuild.co.ke</span>
            </div>

          </div>
        </div>

        {/* Socials */}
        <div>

          <h3 className="text-xl font-semibold mb-4 text-[#D4AF37]">
            Follow Us   
          </h3>

          <div className="flex gap-4">

            <FaFacebookF className="text-xl hover:text-[#D4AF37] cursor-pointer transition" />

            <FaInstagram className="text-xl hover:text-[#D4AF37] cursor-pointer transition" />

            <FaLinkedinIn className="text-xl hover:text-[#D4AF37] cursor-pointer transition" />
          </div>

        </div>

      </div>

      <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-500">

        © {new Date().getFullYear()} Terrabuild Co. Limited. All rights reserved.

      </div>

    </footer>
  );
}