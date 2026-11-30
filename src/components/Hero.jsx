import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      className="relative min-h-[580px] flex items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(0,35,85,.95), rgba(56,78,146,.55)), url('/images/hero.jpg')",
      }}
    >
      <div className="max-w-7xl mx-auto px-5 py-24 w-full text-white">
        <span className="text-brand-orange font-bold tracking-[3px] text-sm">
          AFRICAN FORUM FOR RESEARCH AND EDUCATION IN HEALTH
        </span>

        <h1 className="font-heading text-4xl md:text-6xl font-bold leading-tight max-w-3xl mt-6">
          Advancing Health Research & Education in Africa
        </h1>

        <p className="text-gray-200 max-w-2xl mt-6 leading-8">
          Connecting health professionals, researchers, educators and
          institutions to improve healthcare through research, education and
          capacity building.
        </p>

        <div className="flex flex-wrap gap-4 mt-9">
          <Link
            to="/events"
            className="bg-brand-orange hover:bg-white hover:text-brand-blue px-7 py-4 rounded-md font-bold flex items-center gap-2 transition"
          >
            Explore Events <FaArrowRight size={18} />
          </Link>

          <Link
            to="/abstracts"
            className="border border-white px-7 py-4 rounded-md font-bold hover:bg-white hover:text-brand-blue transition"
          >
            Submit Abstract
          </Link>
        </div>
      </div>
    </section>
  );
}
