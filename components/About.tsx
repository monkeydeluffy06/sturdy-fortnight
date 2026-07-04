export default function About() {
  return (
    <section
  id="about"
  className="bg-[#0B2235] py-24 px-6"
>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>
          <p className="text-[#D4AF37] font-semibold uppercase tracking-widest">
            About Terrabuild
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Building Kenya's Future,
            <span className="text-[#D4AF37]"> One Project at a Time.</span>
          </h2>

          <p className="text-gray-300 mt-8 leading-8">
            Terrabuild Co. Limited is committed to delivering innovative,
            durable and sustainable construction solutions.
            We combine engineering excellence, skilled craftsmanship,
            and modern technology to create projects that stand the test of time.
          </p>

          <button className="mt-10 bg-[#D4AF37] text-[#081B29] px-8 py-4 rounded-lg font-bold hover:scale-105 transition">
            Learn More
          </button>
        </div>

        {/* Right Side */}
        <div className="grid grid-cols-2 gap-6">

          <div className="bg-[#10293C] rounded-2xl p-8 text-center">
            <h3 className="text-5xl font-bold text-[#D4AF37]">150+</h3>
            <p className="mt-3 text-gray-300">Projects Completed</p>
          </div>

          <div className="bg-[#10293C] rounded-2xl p-8 text-center">
            <h3 className="text-5xl font-bold text-[#D4AF37]">98%</h3>
            <p className="mt-3 text-gray-300">Client Satisfaction</p>
          </div>

          <div className="bg-[#10293C] rounded-2xl p-8 text-center">
            <h3 className="text-5xl font-bold text-[#D4AF37]">35+</h3>
            <p className="mt-3 text-gray-300">Professional Experts</p>
          </div>

          <div className="bg-[#10293C] rounded-2xl p-8 text-center">
            <h3 className="text-5xl font-bold text-[#D4AF37]">2026</h3>
            <p className="mt-3 text-gray-300">Established</p>
          </div>

        </div>

      </div>
    </section>
  );
}