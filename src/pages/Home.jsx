import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBookOpen,
  FaCalendarAlt,
  FaGlobeAfrica,
  FaUsers,
} from "react-icons/fa";

import SectionHeading from "../components/SectionHeading";
import EventCard from "../components/EventCard";
import Newsletter from "../components/Newsletter";

const events = [
  {
    title: "TVET CDACC Annual Conference",
    date: "Coming soon",
    location: "Africa",
    category: "Conference",
    description:
      "A gathering for healthcare professionals, educators and researchers to share ideas and strengthen collaboration.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865",
    link: "/events",
  },
  {
    title: "Healthcare Research Workshop",
    date: "Coming soon",
    location: "Online",
    category: "Workshop",
    description:
      "Explore research approaches, knowledge exchange and practical healthcare innovations.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
    link: "/events",
  },
  {
    title: "Health Education Forum",
    date: "Coming soon",
    location: "Africa",
    category: "Forum",
    description:
      "Connect with colleagues working to advance health professions education.",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94",
    link: "/events",
  },
];

const focusAreas = [
  {
    icon: FaBookOpen,
    title: "Education",
    description:
      "Supporting health professions education and lifelong learning.",
  },
  {
    icon: FaUsers,
    title: "Collaboration",
    description:
      "Building connections between institutions and health professionals.",
  },
  {
    icon: FaGlobeAfrica,
    title: "Research",
    description:
      "Encouraging research, knowledge sharing and evidence-informed practice.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-blue px-6 py-24 text-white md:py-32">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-brand-secondary/40 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-brand-orange/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="font-bold uppercase tracking-[0.2em] text-orange-300">
            African Forum for Research and Education in Health
          </p>

          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Advancing Health Through Education, Research and Collaboration
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100">
            Connecting people and institutions to strengthen health professions
            education, research and healthcare systems across Africa.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-7 py-4 font-bold text-white transition hover:bg-orange-600"
            >
              Explore Events               <FaArrowRight size={18} />
            </Link>

            <Link
              to="/gallery"
              className="rounded-xl border border-white/40 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-brand-blue"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Welcome to TVET CDACC"
              title="Working Together for Better Health in Africa"
              description="TVET CDACC brings together people and institutions committed to improving health through education, research and collaboration."
            />

            <p className="leading-8 text-slate-600">
              Discover programmes, events and opportunities to connect with a
              wider community of health professionals and partners.
            </p>

            <Link
              to="/events"
              className="mt-7 inline-flex items-center gap-2 font-bold text-brand-orange hover:text-brand-blue"
            >
              Discover more               <FaArrowRight size={18} />
            </Link>
          </div>

          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d"
              alt="Healthcare professionals working together"
              className="h-[380px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Focus areas */}
      <section className="bg-brand-light px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What we do"
            title="Our Areas of Focus"
            description="Explore the themes that support our work and community."
            centered
          />

          <div className="grid gap-7 md:grid-cols-3">
            {focusAreas.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-blue text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-brand-blue">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              eyebrow="Connect with us"
              title="Featured Events"
              description="Explore opportunities to meet, learn and share."
            />

            <Link
              to="/events"
              className="mb-10 inline-flex items-center gap-2 font-bold text-brand-orange hover:text-brand-blue"
            >
              All Events               <FaArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.title} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-brand-blue px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <FaCalendarAlt className="mx-auto text-orange-300" size={40} />

          <h2 className="mt-5 text-3xl font-bold md:text-4xl">
            Be Part of the Conversation
          </h2>

          <p className="mt-4 leading-7 text-blue-100">
            Explore our events, share knowledge and connect with the wider
            health community.
          </p>

          <Link
            to="/events"
            className="mt-7 inline-flex rounded-xl bg-brand-orange px-7 py-4 font-bold text-white hover:bg-orange-600"
          >
            Explore Opportunities
          </Link>
        </div>
      </section>

      <Newsletter />
    </main>
  );
}
