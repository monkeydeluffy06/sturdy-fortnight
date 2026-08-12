import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="pt-36 pb-24 bg-[#081B29] text-white">
        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl md:text-7xl font-bold text-[#D4AF37]">
            About Terrabuild
          </h1>

          <p className="mt-8 text-xl text-gray-300 max-w-3xl leading-9">
            Established in 2026, Terrabuild Co. Limited is a Kenyan
            construction and engineering company committed to delivering
            innovative, reliable, and high-quality construction solutions.
          </p>

        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-[#081B29]">
            Who We Are
          </h2>

          <p className="mt-8 text-gray-700 leading-9 text-lg">
            Terrabuild Co. Limited was founded with a vision to redefine
            construction through quality, innovation, and integrity.
            We deliver residential, commercial, and infrastructure
            projects that meet the highest standards while building
            lasting relationships with our clients and partners.
          </p>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">

          <div className="bg-white rounded-2xl p-10 shadow-lg">
            <h2 className="text-3xl font-bold text-[#D4AF37]">
              Our Mission
            </h2>

            <p className="mt-6 text-gray-700 leading-8">
              To deliver world-class construction and engineering
              solutions through innovation, integrity, quality
              workmanship, and exceptional customer service.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-10 shadow-lg">
            <h2 className="text-3xl font-bold text-[#D4AF37]">
              Our Vision
            </h2>

            <p className="mt-6 text-gray-700 leading-8">
              To become one of East Africa's most trusted and respected
              construction companies through excellence, innovation,
              and sustainable development.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}