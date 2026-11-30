import { FaRegClock, FaMapMarkerAlt } from "react-icons/fa";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";

const agenda = [
  {
    time: "09:00 AM",
    title: "Registration and Welcome",
    type: "Opening",
    description: "Participant registration and welcome session.",
  },
  {
    time: "10:00 AM",
    title: "Opening Session",
    type: "Plenary",
    description: "Opening remarks and conference overview.",
  },
  {
    time: "11:00 AM",
    title: "Scientific Presentations",
    type: "Presentations",
    description: "Research presentations and knowledge exchange.",
  },
  {
    time: "02:00 PM",
    title: "Panel Discussion",
    type: "Discussion",
    description: "A facilitated discussion with invited participants.",
  },
  {
    time: "04:00 PM",
    title: "Closing Session",
    type: "Closing",
    description: "Reflections, key takeaways and closing remarks.",
  },
];

export default function Agenda() {
  return (
    <main>
      <PageHero
        eyebrow="Programme"
        title="Conference Agenda"
        description="View the programme structure and explore the sessions planned for the event."
      />

      <section className="bg-brand-light px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Programme overview"
            title="Daily Schedule"
            description="An example programme layout. Update the sessions, times and venues with the confirmed event agenda."
          />

          <div className="mb-8 flex flex-wrap gap-5 rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-brand-orange" />
              <div>
                <p className="text-xs text-slate-500">Venue</p>
                <p className="font-semibold text-brand-blue">To be announced</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <FaRegClock className="text-brand-orange" />
              <div>
                <p className="text-xs text-slate-500">Schedule</p>
                <p className="font-semibold text-brand-blue">
                  Times shown are illustrative
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            {agenda.map((item, index) => (
              <article
                key={item.title}
                className="relative grid gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:grid-cols-[150px_1fr]"
              >
                <div>
                  <span className="inline-flex rounded-lg bg-brand-blue px-4 py-2 font-bold text-white">
                    {item.time}
                  </span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-bold text-brand-blue">
                      {item.title}
                    </h3>
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-brand-orange">
                      {item.type}
                    </span>
                  </div>

                  <p className="mt-2 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>

                <span className="absolute right-5 top-5 text-sm font-bold text-slate-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
