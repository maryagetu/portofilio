import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-black text-white py-20 px-6">
    <section id="contact" className="..."></section>
      <div className="max-w-5xl mx-auto text-center space-y-8">

        <h2 className="text-4xl md:text-5xl font-bold">
          Let's <span className="text-purple-400">Connect</span>
        </h2>

        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
          I'm currently seeking internship and entry-level opportunities.
          Feel free to reach out if you have any questions or just want to connect!
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-zinc-300">

          <div className="flex items-center gap-2">
            <Mail size={18} className="text-purple-400" />
            <a href="mailto:maryagetu04@gmail.com" className="hover:text-purple-400 transition">
              maryagetu04@gmail.com
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Phone size={18} className="text-purple-400" />
            <a href="tel:+251992067572" className="hover:text-purple-400 transition">
              +251992067572
            </a>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-purple-400" />
            <span>Adiss Ababa, Ethiopia</span>
          </div>

        </div>

        <div className="pt-6">
          <a
            href="mailto:maryagetu04@gmail.com"
            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full hover:scale-105 transition font-semibold"
          >
            Send Message
          </a>
        </div>

      </div>
    </section>
  );
}