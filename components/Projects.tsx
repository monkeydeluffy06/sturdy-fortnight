export default function Projects() {
  return (
    <section className="bg-[#0B2235] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-[#D4AF37]">
          Featured Projects
        </h2>

        <p className="text-center text-gray-400 mt-4 max-w-3xl mx-auto">
          Discover some of our recent construction and engineering projects
          delivered with excellence across Kenya.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {/* Project 1 */}
          <div className="bg-[#10293C] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
            <img
              src="/project1.jpg"
              alt="Residential Project"
              className="w-full h-64 object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold text-[#D4AF37]">
                Residential Homes
              </h3>

              <p className="text-gray-400 mt-3">
                Modern homes built with quality craftsmanship and attention
                to detail.
              </p>
            </div>
          </div>

          {/* Project 2 */}
          <div className="bg-[#10293C] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
            <img
              src="/project2.jpg"
              alt="Commercial Project"
              className="w-full h-64 object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold text-[#D4AF37]">
                Commercial Buildings
              </h3>

              <p className="text-gray-400 mt-3">
                Offices, shopping centres and business developments designed
                for success.
              </p>
            </div>
          </div>

          {/* Project 3 */}
          <div className="bg-[#10293C] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
            <img
              src="/project3.jpg"
              alt="Infrastructure Project"
              className="w-full h-64 object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold text-[#D4AF37]">
                Civil Engineering
              </h3>

              <p className="text-gray-400 mt-3">
                Roads, drainage systems and infrastructure projects completed
                to the highest standards.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}