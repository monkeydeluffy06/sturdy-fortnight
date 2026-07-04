export default function Hero() {
  return (
    <section
  id="home"
      className="relative h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{
        backgroundImage: "url('/hero.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#081B29]/75"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl px-6 text-center">

        <p className="uppercase tracking-[6px] text-[#D4AF37] font-semibold mb-4">
          TERRABUILD CO. LIMITED
        </p>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight">
          BUILD THE FUTURE.
        </h1>

        <h2 className="mt-4 text-3xl md:text-5xl text-[#D4AF37] font-light">
          Together.
        </h2>

        <p className="mt-8 max-w-3xl mx-auto text-lg md:text-xl text-gray-300 leading-8">
          We design and build exceptional residential, commercial and
          civil engineering projects with quality, innovation and
          integrity across Kenya.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">

          <button className="bg-[#D4AF37] text-[#081B29] px-8 py-4 rounded-lg font-bold hover:scale-105 transition duration-300">
            Request a Quote
          </button>

          <button className="border-2 border-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#081B29] transition duration-300">
            View Projects
          </button>

        </div>

      </div>
    </section>
  );
}