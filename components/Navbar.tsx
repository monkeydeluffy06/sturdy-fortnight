import Image from "next/image";

export default function Navbar() {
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

        {/* Navigation */}
        <ul className="hidden md:flex gap-8 text-white">
          <li><a href="#home" className="hover:text-[#D4AF37] transition">Home</a></li>
<li><a href="#about" className="hover:text-[#D4AF37] transition">About</a></li>
<li><a href="#services" className="hover:text-[#D4AF37] transition">Services</a></li>
<li><a href="#projects" className="hover:text-[#D4AF37] transition">Projects</a></li>
<li><a href="#contact" className="hover:text-[#D4AF37] transition">Contact</a></li>
        </ul>

        {/* Button */}
        <button className="bg-[#D4AF37] text-[#081B29] px-5 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition">
          Request Quote
        </button>

      </div>
    </nav>
  );
}