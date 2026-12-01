import { Link } from "react-router-dom";
import { FaCalendarAlt, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";
import PageHero from "../components/PageHero";

const events = [
  {
    id: "tvet-cdacc-international-conference",
    title: "1st International Curriculum and Assessment Conference",
    date: "25–27 May 2027",
    location: "Venue to be announced",
    category: "Call for Abstracts",
    description:
      "Advancing Competency-Based Education and Training for Sustainable Development Through Research, Innovation and Industry Partnerships.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865",
  },
];

export default function Events() {
  return (
    <main>
      <PageHero
        eyebrow="Conferences, workshops and programmes"
        title="Events & Conferences"
        description="Discover upcoming conferences, workshops and opportunities to connect, learn and collaborate."
      />

      <section className="bg-brand-light px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="font-bold uppercase tracking-widest text-brand-orange">
              Upcoming events
            </p>
            <h2 className="mt-2 text-3xl font-bold text-brand-blue md:text-4xl">
              Explore Our Events
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event.id}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={event.image}
                    alt={`${event.title} poster`}
                    className="h-72 w-full object-cover bg-white transition duration-500 group-hover:scale-[1.02]"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-brand-orange px-4 py-2 text-xs font-bold text-white shadow">
                    {event.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap gap-4 text-sm text-brand-secondary">
                    <span className="flex items-center gap-2">
                      <FaCalendarAlt />
                      {event.date}
                    </span>

                    <span className="flex items-center gap-2">
                      <FaMapMarkerAlt />
                      {event.location}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold leading-snug text-brand-blue">
                    {event.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 leading-7 text-slate-600">
                    {event.description}
                  </p>

                  <Link
                    to={`/events/${event.id}`}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-orange px-5 py-3 font-bold text-white transition hover:bg-orange-600"
                  >
                    Learn More <FaArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
