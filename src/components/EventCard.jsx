import {
  FaCalendarAlt,
  FaExternalLinkAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function EventCard({ event }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {event.category && (
          <span className="absolute left-4 top-4 rounded-full bg-brand-orange px-4 py-2 text-xs font-bold text-white">
            {event.category}
          </span>
        )}
      </div>

      <div className="p-6">
        <div className="flex flex-wrap gap-4 text-sm text-brand-secondary">
          <span className="flex items-center gap-2">
            <FaCalendarAlt size={16} />
            {event.date}
          </span>
          <span className="flex items-center gap-2">
            <FaMapMarkerAlt size={16} />
            {event.location}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-brand-blue">
          {event.title}
        </h3>

        <p className="mt-3 leading-7 text-slate-600">{event.description}</p>

        <a
          href={event.link || "/events"}
          className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-orange hover:text-brand-blue"
        >
          View details <FaExternalLinkAlt size={17} />
        </a>
      </div>
    </article>
  );
}
