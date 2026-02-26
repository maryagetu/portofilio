import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";

export default function Projects() {
  const projects = [
    {
      title: "Emar Educational Website",
      image: project1,
      description:
        "A responsive educational platform designed for business training and online learning. It features structured programs, interactive sections, and a modern user interface to enhance the learning experience.",
      tech: ["React", "Tailwind CSS", "Responsive Design"],
      github: "https://github.com/maryagetu/Front-end-projects",
    },
    {
      title: "Food Delivery App",
      image: project2,
      description:
        "A modern food ordering application built with React featuring dynamic menus, cart management, and smooth user interactions. Designed with a clean UI for an intuitive ordering experience.",
      tech: ["React", "CSS", "State Management"],
      github: "https://github.com/maryagetu/Web-react",
    },
  ];

  return (
    <section className="bg-black text-white py-16 md:py-20 px-6">
    <section id="projects" className="..."></section>
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          My <span className="text-purple-400">Projects</span>
        </h2>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-purple-500 transition duration-300"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-8 space-y-5 text-center">
                <h3 className="text-2xl font-semibold group-hover:text-purple-400 transition">
                  {project.title}
                </h3>

                <p className="text-zinc-400 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-3 justify-center">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Centered GitHub Button */}
                <div className="pt-4 flex justify-center">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 border border-purple-500 rounded-lg hover:bg-purple-500/20 hover:scale-105 transition"
                  >
                    View on GitHub
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}