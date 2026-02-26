export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          Marya.Dev
        </h1>

        {/* Links */}
        <ul className="hidden md:flex space-x-10 font-medium text-gray-700">

          <li><a href="#home" className="hover:text-purple-600 transition">Home</a></li>
          <li><a href="#about" className="hover:text-purple-600 transition">About</a></li>
          <li><a href="#skills" className="hover:text-purple-600 transition">Skills</a></li>
          <li><a href="#projects" className="hover:text-purple-600 transition">Projects</a></li>
          <li><a href="#contact" className="hover:text-purple-600 transition">Contact</a></li>

        </ul>
      </div>
    </nav>
  );
}