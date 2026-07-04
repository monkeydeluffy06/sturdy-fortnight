"use client";

import CountUp from "react-countup";

export default function Stats() {
  return (
    <section className="bg-[#081B29] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-[#D4AF37]">
          Our Achievements
        </h2>

        <p className="text-center text-gray-400 mt-4 max-w-3xl mx-auto">
          We take pride in delivering quality construction and engineering
          solutions across Kenya.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-16">

          <div className="text-center">
            <h3 className="text-5xl font-extrabold text-[#D4AF37]">
              <CountUp end={150} duration={3} />+
            </h3>
            <p className="mt-3 text-gray-300">Projects Completed</p>
          </div>

          <div className="text-center">
            <h3 className="text-5xl font-extrabold text-[#D4AF37]">
              <CountUp end={50} duration={3} />+
            </h3>
            <p className="mt-3 text-gray-300">Professional Team</p>
          </div>

          <div className="text-center">
            <h3 className="text-5xl font-extrabold text-[#D4AF37]">
              <CountUp end={12} duration={3} />+
            </h3>
            <p className="mt-3 text-gray-300">Years Experience</p>
          </div>

          <div className="text-center">
            <h3 className="text-5xl font-extrabold text-[#D4AF37]">
              <CountUp end={98} duration={3} />%
            </h3>
            <p className="mt-3 text-gray-300">Client Satisfaction</p>
          </div>

        </div>

      </div>
    </section>
  );
}