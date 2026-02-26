import profile from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-black text-white flex items-center px-6 md:px-16 pt-24 overflow-hidden"
    >
      {/* Glow Background Effects */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 rounded-full blur-[150px] opacity-15 top-[-100px] left-[-100px]"></div>
      <div className="absolute w-[400px] h-[400px] bg-pink-500 rounded-full blur-[120px] opacity-15 bottom-[-80px] right-[-80px]"></div>

      <div className="relative max-w-6xl mx-auto w-full grid md:grid-cols-2 items-center gap-12">
        
        {/* Left Side - Text */}
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi, I'm <span className="text-purple-400">Marya Getu</span>
          </h1>

          <p className="text-zinc-400 text-lg md:text-xl leading-relaxed">
            Front-End Web Developer & 4th Year Computer Science and Engineering Student 
            at Adama Science and Technology University.
            I design and build attractive, modern, and user-friendly web experiences 
            using React and modern web technologies.
          </p>

          <div className="flex justify-center md:justify-start gap-4 pt-4">
            <a
              href="https://github.com/maryagetu"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg shadow-purple-500/30 hover:scale-105 transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/marya-getu-14003b319"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-purple-500 rounded-full hover:bg-purple-500/20 transition"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-purple-500 blur-2xl opacity-40"></div>
            <img
              src={profile}
              alt="Marya Getu"
              className="relative w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-purple-500"
            />
          </div>
        </div>

      </div>
    </section>
  );
}