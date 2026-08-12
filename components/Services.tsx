import Link from "next/link";

const services = [
  {
    title: "Residential Construction",
    description:
      "Quality homes and residential developments designed around comfort, durability, and modern living.",
  },
  {
    title: "Commercial Construction",
    description:
      "Professional construction solutions for offices, retail spaces, schools, and business facilities.",
  },
  {
    title: "Civil Engineering",
    description:
      "Civil works including roads, drainage, earthworks, and infrastructure development.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#081B29] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[#D4AF37] uppercase tracking-[0.25em] font-semibold">
            What We Do
          </p>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            Our Services
          </h2>

          <p className="mt-5 text-gray-400 leading-8">
            Construction and engineering solutions delivered with
            professionalism, quality, and attention to detail.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-[#10293C] rounded-2xl p-8 shadow-lg hover:-translate-y-2 transition duration-300"
            >
              <div className="w-12 h-1 bg-[#D4AF37] mb-6" />

              <h3 className="text-2xl font-bold text-[#D4AF37]">
                {service.title}
              </h3>

              <p className="mt-4 text-gray-300 leading-7">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-block border-2 border-[#D4AF37] text-[#D4AF37] px-7 py-3 rounded-lg font-semibold hover:bg-[#D4AF37] hover:text-[#081B29] transition"
          >
            View All Services
          </Link>
        </div>

      </div>
    </section>
  );
}