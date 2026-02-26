import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaGitAlt, 
  FaGithub 
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 size={40} className="text-orange-500" /> },
    { name: "CSS", icon: <FaCss3Alt size={40} className="text-blue-500" /> },
    { name: "JavaScript", icon: <FaJs size={40} className="text-yellow-400" /> },
    { name: "React", icon: <FaReact size={40} className="text-cyan-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={40} className="text-sky-400" /> },
    { name: "Git", icon: <FaGitAlt size={40} className="text-red-500" /> },
    { name: "GitHub", icon: <FaGithub size={40} className="text-white" /> },
    { name: "Responsive Design", icon: <FaCss3Alt size={40} className="text-purple-400" /> },
  ];

  return (
    <section id="skills" className="bg-black text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          My <span className="text-purple-400">Skills</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-xl py-10 flex flex-col items-center
                         hover:border-purple-500 hover:scale-105 transition duration-300"
            >
              {skill.icon}
              <p className="mt-4 text-lg font-medium">{skill.name}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}