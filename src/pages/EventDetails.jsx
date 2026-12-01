import { Link } from "react-router-dom";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaFileAlt,
  FaArrowLeft,
  FaEnvelope,
} from "react-icons/fa";
import PageHero from "../components/PageHero";

const subThemes = [
  "Curriculum Development, Industry Partnership and Labour Market Alignment in Competency-Based Education",
  "Innovation and Digital Transformation in CBET Assessment and Certification",
  "Evidence-Based Research and Quality Assurance for TVET Transformation",
  "Inclusive TVET and Entrepreneurship for Economic Transformation",
  "Cross-Cutting Themes",
];

const deadlines = [
  ["24 January 2027", "Deadline for abstract submission"],
  ["19 February 2027", "Review of abstracts"],
  ["5 March 2027", "Notification to authors"],
  ["28 March 2027", "Deadline for submission of PowerPoint presentations"],
  ["30 April 2027", "Deadline for submission of full papers"],
];

export default function EventDetails() {
  return (
    <main>
      <PageHero
        eyebrow="Call for abstracts · May 2027"
        title="1st International Curriculum and Assessment Conference"
        description="Technical and Vocational Education and Training Curriculum Development, Assessment and Certification Council (TVET CDACC)."
      />

      <section className="bg-brand-light px-6 py-14">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/events"
            className="mb-8 inline-flex items-center gap-2 font-semibold text-brand-secondary hover:text-brand-orange"
          >
            <FaArrowLeft /> Back to Events
          </Link>

          <div className="grid items-start gap-10 lg:grid-cols-[1fr_0.85fr]">
            {/* Event information */}
            <div className="rounded-2xl bg-white p-6 shadow-sm md:p-9">
              <span className="inline-block rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-brand-orange">
                Call for Abstracts
              </span>

              <h2 className="mt-5 text-2xl font-bold text-brand-blue md:text-3xl">
                Conference Overview
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                The Technical and Vocational Education and Training Curriculum
                Development, Assessment and Certification Council (TVET CDACC)
                is hosting the 1st International Curriculum and Assessment
                Conference.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-brand-light p-5">
                  <FaCalendarAlt className="text-2xl text-brand-orange" />
                  <p className="mt-3 text-sm text-slate-500">
                    Conference dates
                  </p>
                  <p className="mt-1 font-bold text-brand-blue">
                    25–27 May 2027
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Excursion: 28 May 2027
                  </p>
                </div>

                <div className="rounded-xl bg-brand-light p-5">
                  <FaMapMarkerAlt className="text-2xl text-brand-orange" />
                  <p className="mt-3 text-sm text-slate-500">Venue</p>
                  <p className="mt-1 font-bold text-brand-blue">
                    To be confirmed
                  </p>
                </div>
              </div>

              <h3 className="mt-9 text-xl font-bold text-brand-blue">
                Conference Theme
              </h3>

              <p className="mt-3 rounded-xl border-l-4 border-brand-orange bg-brand-light p-5 leading-8 text-brand-blue">
                Advancing Competency-Based Education and Training for
                Sustainable Development Through Research, Innovation and
                Industry Partnerships.
              </p>

              <h3 className="mt-9 text-xl font-bold text-brand-blue">
                Conference Sub-Themes
              </h3>

              <ol className="mt-4 space-y-3">
                {subThemes.map((theme, index) => (
                  <li
                    key={theme}
                    className="flex gap-4 rounded-xl border border-slate-100 p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-blue font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="leading-7 text-slate-700">{theme}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Poster */}
            <aside className="rounded-2xl bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-brand-blue">
                Conference Poster
              </h2>

              <a
                href="/conference-poster.jpeg"
                target="_blank"
                rel="noreferrer"
                className="block"
              >
                <img
                  src="/conference-poster.jpeg"
                  alt="TVET CDACC 1st International Curriculum and Assessment Conference call for abstracts poster"
                  className="h-auto w-full rounded-xl border border-slate-200"
                />
              </a>

              <p className="mt-3 text-center text-sm text-slate-500">
                Select the poster to view it at full size.
              </p>

              <div className="mt-6 rounded-xl bg-brand-blue p-5 text-white">
                <h3 className="font-bold">Conference Contact</h3>
                <a
                  href="mailto:conference@tvetcdacc.go.ke"
                  className="mt-3 flex items-center gap-2 break-all text-blue-100 hover:text-orange-300"
                >
                  <FaEnvelope className="shrink-0" />
                  conference@tvetcdacc.go.ke
                </a>
                <a
                  href="https://www.tvetcdacc.go.ke"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm font-semibold text-orange-300 hover:text-white"
                >
                  TVET CDACC Website
                </a>
              </div>
            </aside>
          </div>

          {/* Abstract guidelines */}
          <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm md:p-9">
            <div className="flex items-center gap-3">
              <FaFileAlt className="text-2xl text-brand-orange" />
              <h2 className="text-2xl font-bold text-brand-blue">
                Abstract Submission Guidelines
              </h2>
            </div>

            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                "Align the abstract with the conference theme and at least one sub-theme.",
                "Integrate the background, objectives, methodology, findings and conclusion into one coherent paragraph without subheadings.",
                "Include 3–5 relevant keywords.",
                "Use one single-spaced paragraph, maximum 300 words.",
                "Use Times New Roman, font size 12.",
                "Submit in MS Word format.",
              ].map((item, index) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl bg-brand-light p-4"
                >
                  <span className="font-bold text-brand-orange">
                    {index + 1}.
                  </span>
                  <span className="leading-7 text-slate-700">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl bg-brand-blue p-6 text-white">
                <h3 className="text-lg font-bold">Abstract Title</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-blue-100">
                  <li>Be concise.</li>
                  <li>Align with the conference theme and sub-themes.</li>
                  <li>Contain a maximum of 21 words.</li>
                  <li>Use Times New Roman, font size 12.</li>
                  <li>Use spacing of 1.5.</li>
                </ul>
              </div>

              <div className="rounded-xl bg-brand-blue p-6 text-white">
                <h3 className="text-lg font-bold">Authors' Information</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-blue-100">
                  <li>
                    List author names, with the first author designated as
                    corresponding author.
                  </li>
                  <li>Include authors' email addresses and phone numbers.</li>
                  <li>
                    Include each author's institution, city and country where
                    applicable.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Deadlines */}
          <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm md:p-9">
            <h2 className="text-2xl font-bold text-brand-blue">
              Important Dates and Deadlines
            </h2>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[500px] text-left">
                <thead>
                  <tr className="bg-brand-blue text-white">
                    <th className="rounded-l-lg p-4">Date</th>
                    <th className="rounded-r-lg p-4">Activity</th>
                  </tr>
                </thead>
                <tbody>
                  {deadlines.map(([date, activity]) => (
                    <tr key={date} className="border-b border-slate-100">
                      <td className="p-4 font-semibold text-brand-blue">
                        {date}
                      </td>
                      <td className="p-4 text-slate-600">{activity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Participation fees */}
          <section className="mt-10 rounded-2xl bg-brand-blue p-7 text-white md:p-9">
            <h2 className="text-2xl font-bold">Participation Fees</h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl bg-white/10 p-6">
                <p className="text-sm text-blue-100">
                  East African participants
                </p>
                <p className="mt-2 text-3xl font-bold text-orange-300">
                  KSH 15,000
                </p>
              </div>

              <div className="rounded-xl bg-white/10 p-6">
                <p className="text-sm text-blue-100">
                  International participants
                </p>
                <p className="mt-2 text-3xl font-bold text-orange-300">
                  USD 200
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-6 text-blue-100">
              Refer to the official conference poster or contact the conference
              organisers for payment instructions and confirmation.
            </p>
          </section>

          <div className="mt-10 rounded-2xl border border-orange-200 bg-orange-50 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-brand-blue">
              Interested in Participating?
            </h2>
            <p className="mt-3 leading-7 text-slate-700">
              For abstract submission information and conference enquiries,
              contact the organisers directly.
            </p>
            <a
              href="mailto:conference@tvetcdacc.go.ke"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-orange px-6 py-3 font-bold text-white hover:bg-orange-600"
            >
              <FaEnvelope /> Email Conference Organisers
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
