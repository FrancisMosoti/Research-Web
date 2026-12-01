import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  const socialLinks = [
    {
      icon: FaFacebookF,
      label: "Facebook",
      url: "https://www.facebook.com/tvetcdacc",
    },
    {
      icon: FaInstagram,
      label: "Instagram",
      url: "https://www.instagram.com/tvet_cdacc/",
    },
    {
      icon: FaTwitter,
      label: "X",
      url: "https://x.com/cdacc_tvet",
    },
    {
      icon: FaEnvelope,
      label: "Email",
      url: "mailto:conference@tvetcdacc.go.ke",
    },
  ];

  return (
    <footer className="bg-brand-blue text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold">TVET CDACC</h2>

          <div className="mt-3 h-1 w-14 rounded bg-brand-orange" />

          <p className="mt-5 max-w-sm leading-7 text-blue-100">
            Supporting quality TVET through competency-based curricula,
            assessment, certification, research and collaboration.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-lg font-semibold">Quick Links</h3>

          <ul className="mt-5 space-y-3 text-blue-100">
            <li>
              <a href="/" className="transition hover:text-brand-orange">
                Home
              </a>
            </li>
            <li>
              <a href="/events" className="transition hover:text-brand-orange">
                Events
              </a>
            </li>
            <li>
              <a href="/gallery" className="transition hover:text-brand-orange">
                Gallery
              </a>
            </li>
            <li>
              <a href="/agenda" className="transition hover:text-brand-orange">
                Agenda
              </a>
            </li>
            <li>
              <a
                href="/abstracts"
                className="transition hover:text-brand-orange"
              >
                Abstracts
              </a>
            </li>
          </ul>
        </div>

        {/* Social links */}
        <div>
          <h3 className="text-lg font-semibold">Stay Connected</h3>

          <p className="mt-5 text-blue-100">
            Follow our updates and connect with our community.
          </p>

          <div className="mt-5 flex gap-4">
            {socialLinks.map(({ icon: Icon, label, url }) => (
              <a
                key={label}
                href={url}
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand-orange"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 px-6 py-5 text-center text-sm text-blue-100">
        © {new Date().getFullYear()} TVET CDACC. All rights reserved.
      </div>
    </footer>
  );
}
