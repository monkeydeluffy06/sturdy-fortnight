import { ShieldCheck, HardHat, Building2, Clock3 } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="bg-[#0B2235] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-[#D4AF37]">
          Why Choose Terrabuild?
        </h2>

        <p className="text-center text-gray-400 mt-4 max-w-3xl mx-auto">
          We combine quality workmanship, innovative solutions and
          professional project management to deliver outstanding results.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          <div className="bg-[#10293C] rounded-2xl p-8 text-center hover:scale-105 transition">
            <ShieldCheck size={50} className="mx-auto text-[#D4AF37]" />
            <h3 className="mt-5 text-2xl font-bold">Quality</h3>
            <p className="mt-3 text-gray-400">
              We deliver projects that meet high construction standards.
            </p>
          </div>

          <div className="bg-[#10293C] rounded-2xl p-8 text-center hover:scale-105 transition">
            <HardHat size={50} className="mx-auto text-[#D4AF37]" />
            <h3 className="mt-5 text-2xl font-bold">Safety</h3>
            <p className="mt-3 text-gray-400">
              Safety is at the core of every project we undertake.
            </p>
          </div>

          <div className="bg-[#10293C] rounded-2xl p-8 text-center hover:scale-105 transition">
            <Building2 size={50} className="mx-auto text-[#D4AF37]" />
            <h3 className="mt-5 text-2xl font-bold">Experience</h3>
            <p className="mt-3 text-gray-400">
              Professional construction solutions for residential and commercial projects.
            </p>
          </div>

          <div className="bg-[#10293C] rounded-2xl p-8 text-center hover:scale-105 transition">
            <Clock3 size={50} className="mx-auto text-[#D4AF37]" />
            <h3 className="mt-5 text-2xl font-bold">On Time</h3>
            <p className="mt-3 text-gray-400">
              We value deadlines and strive to complete projects on schedule.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}