import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#081B29] text-white pt-40">

        {/* Hero */}
        <section className="px-6 pb-20">
          <div className="max-w-7xl mx-auto">

            <p className="text-[#D4AF37] uppercase tracking-[0.3em] font-semibold">
              Get In Touch
            </p>

            <h1 className="mt-4 text-5xl md:text-7xl font-extrabold">
              Contact Terrabuild
            </h1>

            <p className="mt-8 max-w-3xl text-lg md:text-xl text-gray-300 leading-8">
              Have a construction or engineering project in mind?
              Tell us about it and let's start the conversation.
            </p>

          </div>
        </section>

        {/* Contact Content */}
        <section className="bg-gray-100 text-[#081B29] py-24 px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14">

            {/* Contact Information */}
            <div>

              <h2 className="text-4xl font-bold">
                Let's Talk About Your Project
              </h2>

              <p className="mt-6 text-gray-600 leading-8">
                Whether you are planning a residential development,
                commercial project, civil works, renovation, or another
                construction project, our team would be happy to hear from you.
              </p>

              <div className="mt-10 space-y-7">

                <div className="flex items-start gap-4">
                  <MapPin className="text-[#B08D20] mt-1" size={28} />

                  <div>
                    <h3 className="font-bold text-xl">
                      Office
                    </h3>

                    <p className="text-gray-600 mt-1">
                      Eldoret, Kenya
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="text-[#B08D20] mt-1" size={28} />

                  <div>
                    <h3 className="font-bold text-xl">
                      Phone
                    </h3>

                    <a
                  href="tel:+254729340481"
                   className="text-gray-600 mt-1 inline-block hover:text-[#B08D20] transition"
         >
                   +254 729 340 481
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="text-[#B08D20] mt-1" size={28} />

                  <div>
                    <h3 className="font-bold text-xl">
                      Email
                    </h3>

                    <a
  href="mailto:info@terrabuild.co.ke"
  className="text-gray-600 mt-1 inline-block hover:text-[#B08D20] transition"
>
  info@terrabuild.co.ke
</a>
                  </div>
                </div>

              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/254729340481"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 mt-10 bg-green-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                <MessageCircle size={22} />
                Chat on WhatsApp
              </a>

            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-xl">

              <h2 className="text-3xl font-bold">
                Request a Quote
              </h2>

              <p className="mt-3 text-gray-500">
                Send us a few details about your project.
              </p>

              <form className="mt-8 space-y-5">

                <div>
                  <label
                    htmlFor="name"
                    className="block mb-2 font-semibold"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block mb-2 font-semibold"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block mb-2 font-semibold"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    placeholder="+254..."
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block mb-2 font-semibold"
                  >
                    Service Required
                  </label>

                  <select
                    id="service"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#D4AF37]"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option value="residential">
                      Residential Construction
                    </option>
                    <option value="commercial">
                      Commercial Construction
                    </option>
                    <option value="civil">
                      Civil Engineering
                    </option>
                    <option value="renovation">
                      Renovation & Remodeling
                    </option>
                    <option value="project-management">
                      Project Management
                    </option>
                    <option value="consultancy">
                      Engineering Consultancy
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block mb-2 font-semibold"
                  >
                    Project Details
                  </label>

                  <textarea
                    id="message"
                    rows={6}
                    placeholder="Tell us about your project..."
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D4AF37] text-[#081B29] py-4 rounded-lg font-bold hover:bg-yellow-400 transition"
                >
                  Send Request
                </button>

              </form>

            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 text-center">

          <div className="max-w-4xl mx-auto">

            <h2 className="text-4xl md:text-5xl font-bold">
              Building the Future. Together.
            </h2>

            <p className="mt-6 text-gray-300 text-lg">
              Let's turn your vision into a project built for the future.
            </p>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}