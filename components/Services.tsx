export default function Services() {
  return (
    <section
  id="services"
  className="bg-[#081B29] py-24 px-6"
>
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-[#D4AF37]">
          Our Services
        </h2>

        <p className="text-center text-gray-400 mt-4 max-w-2xl mx-auto">
          We deliver high-quality construction and engineering solutions
          tailored to residential, commercial, and infrastructure projects.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="bg-[#10293C] rounded-2xl p-8 hover:scale-105 transition shadow-lg">
            <h3 className="text-2xl font-bold text-[#D4AF37]">
              Residential Construction
            </h3>

            <p className="text-gray-300 mt-4">
              Modern homes, apartments, renovations and luxury residences built to the highest standards.
            </p>
          </div>

          <div className="bg-[#10293C] rounded-2xl p-8 hover:scale-105 transition shadow-lg">
            <h3 className="text-2xl font-bold text-[#D4AF37]">
              Commercial Projects
            </h3>

            <p className="text-gray-300 mt-4">
              Offices, schools, shopping centres, warehouses and industrial developments.
            </p>
          </div>

          <div className="bg-[#10293C] rounded-2xl p-8 hover:scale-105 transition shadow-lg">
            <h3 className="text-2xl font-bold text-[#D4AF37]">
              Civil Engineering
            </h3>

            <p className="text-gray-300 mt-4">
              Roads, bridges, drainage systems, infrastructure and public works across Kenya.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}