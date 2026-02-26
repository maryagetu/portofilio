export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-zinc-900 to-zinc-800 text-center text-zinc-400 py-8 px-6">
      <p className="text-sm md:text-base">
        Copyright © {new Date().getFullYear()} Marya Getu. Built with ❤️ using
        HTML, CSS & JavaScript.
      </p>

      <p className="mt-3 text-sm md:text-base">
        Adama Science and Technology University
      </p>
    </footer>
  );
}