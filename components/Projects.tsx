import Link from "next/link";

const projects = [
  {
    title: "Residential Development",
    description:
      "Modern residential construction focused on quality, functionality, and lasting value.",
  },
  {
    title: "Commercial Development",
    description:
      "Professional commercial construction solutions designed around business needs.",
  },
  {
    title: "Civil Infrastructure",
    description:
      "Civil engineering works supporting reliable infrastructure and community development.",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#081B29] py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[#D4AF37] uppercase tracking-[0.25em] font-semibold">
            Our Work
          </p>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            Featured Projects
          </h2>

          <p className="mt-5 text-gray-400 leading-8">
            A preview of the types of projects Terrabuild is positioned to
            deliver across residential, commercial, and civil works.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {projects.map((project) => (
            <article
              key={project.title}
              className="bg-[#10293C] rounded-2xl p-8 shadow-lg hover:-translate-y-2 transition duration-300"
            >
              <p className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wide">
                Terrabuild
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                {project.title}
              </h3>

              <p className="mt-4 text-gray-400 leading-7">
                {project.description}
              </p>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="inline-block border-2 border-[#D4AF37] text-[#D4AF37] px-7 py-3 rounded-lg font-semibold hover:bg-[#D4AF37] hover:text-[#081B29] transition"
          >
            Explore Projects
          </Link>
        </div>

      </div>
    </section>
  );
}