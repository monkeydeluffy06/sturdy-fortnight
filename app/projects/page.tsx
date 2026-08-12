import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const projects = [
  {
    title: "Residential Construction",
    category: "Residential",
    location: "Kenya",
    description:
      "Quality residential construction focused on functionality, durability, and modern design.",
  },
  {
    title: "Commercial Development",
    category: "Commercial",
    location: "Kenya",
    description:
      "Professional commercial construction solutions designed around business needs and long-term value.",
  },
  {
    title: "Civil Infrastructure",
    category: "Civil Engineering",
    location: "Kenya",
    description:
      "Civil engineering and infrastructure works delivered with attention to quality and technical standards.",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#081B29] text-white pt-40">
        {/* Hero */}
        <section className="px-6 pb-24">
          <div className="max-w-7xl mx-auto">
            <p className="text-[#D4AF37] uppercase tracking-[0.3em] font-semibold">
              Our Work
            </p>

            <h1 className="mt-4 text-5xl md:text-7xl font-extrabold">
              Featured Projects
            </h1>

            <p className="mt-8 max-w-3xl text-lg md:text-xl text-gray-300 leading-8">
              Explore the type of construction and engineering work
              Terrabuild Co. Limited is positioned to deliver.
            </p>
          </div>
        </section>

        {/* Projects */}
        <section className="bg-gray-100 text-[#081B29] py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:-translate-y-2 transition duration-300"
                >
                  <span className="inline-block text-sm font-semibold text-[#A67C00] uppercase tracking-wide">
                    {project.category}
                  </span>

                  <h2 className="mt-4 text-2xl font-bold">
                    {project.title}
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    {project.location}
                  </p>

                  <p className="mt-5 text-gray-600 leading-7">
                    {project.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold">
              Have a Project You'd Like Us to Build?
            </h2>

            <p className="mt-6 text-gray-300 text-lg">
              Talk to Terrabuild about your next residential, commercial, or
              civil engineering project.
            </p>

            <a
              href="/contact"
              className="inline-block mt-8 bg-[#D4AF37] text-[#081B29] px-8 py-4 rounded-lg font-bold hover:bg-yellow-400 transition"
            >
              Start a Conversation
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}