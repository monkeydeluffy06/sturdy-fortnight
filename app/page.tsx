import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";

export default function Home() {
  return (
    <main className="bg-[#081B29] text-white">
      <Navbar />
      <Hero />
      <Services />
      <About />
    </main>
  );
}