import Link from "next/link";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#0B2235] py-24 px-6"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <div>
          <p className="text-[#D4AF37] font-semibold uppercase tracking-[0.25em]">
            About Terrabuild
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Building the Future.
            <span className="text-[#D4AF37]"> Together.</span>
          </h2>

          <p className="mt-7 text-gray-300 leading-8">
            Established in 2026, Terrabuild Co. Limited is a forward-thinking
            construction and engineering company committed to delivering
            quality residential, commercial, and infrastructure projects.
          </p>

          <p className="mt-5 text-gray-400 leading-8">
            We combine technical expertise, innovation, responsible
            construction practices, and exceptional workmanship to create
            durable solutions and lasting value for our clients.
          </p>

          <Link
            href="/about"
            className="inline-block mt-8 bg-[#D4AF37] text-[#081B29] px-7 py-3 rounded-lg font-bold hover:bg-yellow-400 transition"
          >
            Learn More About Us
          </Link>
        </div>

        <div className="bg-[#10293C] rounded-2xl p-10 shadow-xl">
          <p className="text-[#D4AF37] uppercase tracking-widest font-semibold">
            Our Commitment
          </p>

          <h3 className="mt-4 text-3xl font-bold">
            Quality. Integrity. Excellence.
          </h3>

          <p className="mt-6 text-gray-300 leading-8">
            Every project is an opportunity to build something meaningful.
            Our commitment is to deliver reliable solutions while developing
            strong relationships with clients, partners, and communities.
          </p>
        </div>

      </div>
    </section>
  );
}