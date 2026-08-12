import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CareersPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#081B29] text-white pt-40 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#D4AF37] font-semibold uppercase tracking-[0.25em]">
            Careers at Terrabuild
          </p>

          <h1 className="mt-5 text-5xl md:text-7xl font-extrabold">
            Build Your Career.
          </h1>

          <p className="mt-6 max-w-3xl text-xl text-gray-300 leading-9">
            Join Terrabuild Co. Limited as we build quality projects,
            develop professional talent, and shape the future together.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}