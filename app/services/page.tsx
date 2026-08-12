import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  const services = [
    {
      title: "Residential Construction",
      description:
        "Quality homes and residential developments designed for comfort, durability, and modern living.",
    },
    {
      title: "Commercial Construction",
      description:
        "Professional construction solutions for offices, retail spaces, schools, and other commercial facilities.",
    },
    {
      title: "Civil Engineering",
      description:
        "Civil works including roads, drainage, earthworks, and infrastructure development.",
    },
    {
      title: "Renovation & Remodeling",
      description:
        "Transforming existing buildings through renovations, extensions, upgrades, and remodeling.",
    },
    {
      title: "Project Management",
      description:
        "Professional planning, coordination, cost control, quality management, and project delivery.",
    },
    {
      title: "Engineering Consultancy",
      description:
        "Technical guidance and construction consultancy to help clients make informed project decisions.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="bg-[#081B29] text-white pt-40">
        {/* Hero */}
        <section className="px-6 pb-24">
          <div className="max-w-7xl mx-auto">
            <p className="text-[#D4AF37] uppercase tracking-[0.3em] font-semibold">
              What We Do
            </p>

            <h1 className="mt-4 text-5xl md:text-7xl font-extrabold">
              Our Services
            </h1>

            <p className="mt-8 max-w-3xl text-lg md:text-xl text-gray-300 leading-8">
              Terrabuild Co. Limited provides dependable construction and
              engineering solutions with a focus on quality, professionalism,
              safety, and lasting value.
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="bg-gray-100 text-[#081B29] py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:-translate-y-2 transition duration-300"
                >
                  <div className="w-12 h-1 bg-[#D4AF37] mb-6" />

                  <h2 className="text-2xl font-bold">
                    {service.title}
                  </h2>

                  <p className="mt-4 text-gray-600 leading-7">
                    {service.description}
                  </p>

                  <a
                    href="/contact"
                    className="inline-block mt-6 text-[#A67C00] font-semibold hover:text-[#D4AF37] transition"
                  >
                    Discuss Your Project →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold">
              Have a Project in Mind?
            </h2>

            <p className="mt-6 text-gray-300 text-lg">
              Let's turn your idea into a professionally planned and executed
              project.
            </p>

            <a
              href="/contact"
              className="inline-block mt-8 bg-[#D4AF37] text-[#081B29] px-8 py-4 rounded-lg font-bold hover:bg-yellow-400 transition"
            >
              Request a Quote
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}