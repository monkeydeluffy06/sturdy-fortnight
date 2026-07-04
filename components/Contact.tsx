import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-[#0B2235] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-[#D4AF37]">
          Contact Us
        </h2>

        <p className="text-center text-gray-400 mt-4 max-w-3xl mx-auto">
          Ready to start your next construction project? We'd love to hear from you.
        </p>

        <div className="grid md:grid-cols-2 gap-16 mt-16">

          {/* Contact Information */}
          <div>

            <div className="flex items-start gap-4 mb-8">
              <MapPin className="text-[#D4AF37]" size={30} />
              <div>
                <h3 className="text-2xl font-semibold">Office</h3>
                <p className="text-gray-400">
                  Eldoret, Kenya
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 mb-8">
              <Phone className="text-[#D4AF37]" size={30} />
              <div>
                <h3 className="text-2xl font-semibold">Phone</h3>
                <p className="text-gray-400">
                  +254 XXX XXX XXX
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-[#D4AF37]" size={30} />
              <div>
                <h3 className="text-2xl font-semibold">Email</h3>
                <p className="text-gray-400">
                  info@terrabuild.co.ke
                </p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <form className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-lg bg-[#10293C] border border-gray-700 focus:outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-lg bg-[#10293C] border border-gray-700 focus:outline-none"
            />

            <textarea
              rows={6}
              placeholder="Your Message"
              className="w-full p-4 rounded-lg bg-[#10293C] border border-gray-700 focus:outline-none"
            ></textarea>

            <button
              className="bg-[#D4AF37] text-[#081B29] px-8 py-4 rounded-lg font-bold hover:scale-105 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}