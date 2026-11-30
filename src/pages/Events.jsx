import { FaArrowRight, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const events = [
  {
    title: "TVET CDACC Annual Conference",
    date: "August 2026",
    location: "Nairobi, Kenya",
    description:
      "Bringing together healthcare professionals, researchers and partners to strengthen health systems across Africa.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865",
  },
  {
    title: "Healthcare Research Symposium",
    date: "September 2026",
    location: "Accra, Ghana",
    description:
      "A platform for sharing research, innovation and practical approaches to healthcare improvement.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
  },
];

export default function Events() {
  return (
    <main>
      <section className="bg-brand-blue py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-3 font-semibold uppercase tracking-widest text-orange-300">
            Connect. Learn. Collaborate.
          </p>
          <h1 className="text-4xl font-bold md:text-5xl">
            Events & Conferences
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-blue-100">
            Explore upcoming conferences, workshops and opportunities to connect
            with the African health community.
          </p>
        </div>
      </section>

      <section className="bg-brand-light py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <span className="font-semibold uppercase tracking-wider text-brand-orange">
              What's happening
            </span>
            <h2 className="mt-2 text-3xl font-bold text-brand-blue">
              Upcoming Events
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {events.map((event) => (
              <article
                key={event.title}
                className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-60 w-full object-cover"
                />

                <div className="p-7">
                  <div className="mb-4 flex flex-wrap gap-4 text-sm text-brand-secondary">
                    <span className="flex items-center gap-2">
                      <FaCalendarAlt size={17} />
                      {event.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <FaMapMarkerAlt size={17} />
                      {event.location}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-brand-blue">
                    {event.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {event.description}
                  </p>

                  <button className="mt-6 flex items-center gap-2 font-semibold text-brand-orange hover:text-brand-blue">
                    Learn More <FaArrowRight size={18} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
