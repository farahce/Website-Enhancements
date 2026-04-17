import { Link } from "react-scroll";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaEnvelope, FaLocationDot, FaPhone, FaXTwitter } from "react-icons/fa6";

const COMPANY_LINKS = [
  { label: "About", to: "story" },
  { label: "Vision", to: "vision" },
  { label: "How we work", to: "process" },
  { label: "Partners", to: "partners" },
  { label: "Locations", to: "branches" },
  { label: "Contact", to: "contact" },
] as const;

const SERVICE_LINKS = [
  "AI Consultancy",
  "Digital Transformation",
  "Software Development",
  "Cybersecurity",
  "Data Analytics",
] as const;

const SOCIALS = [
  { href: "https://linkedin.com", label: "LinkedIn", icon: FaLinkedin },
  { href: "https://instagram.com", label: "Instagram", icon: FaInstagram },
  { href: "https://x.com", label: "X", icon: FaXTwitter },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-gfa-line bg-white text-gfa-muted">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gfa-panel">
                <img src="/assets/logo.png" alt="GFA" className="h-6 w-6 object-contain" />
              </span>
              <p className="font-display text-base font-bold text-gfa-text">
                Ghadeer Future Accelerators
              </p>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6">
              A serious technology partner for ambitious organizations. AI, cybersecurity,
              software, and digital strategy — delivered with discipline.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.24em] text-gfa-text">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_LINKS.map((label) => (
                <li key={label}>
                  <Link
                    to="services"
                    href="#services"
                    smooth
                    offset={-88}
                    duration={600}
                    className="cursor-pointer hover:text-gfa-text"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.24em] text-gfa-text">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COMPANY_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    href={`#${item.to}`}
                    smooth
                    offset={-88}
                    duration={600}
                    className="cursor-pointer hover:text-gfa-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.24em] text-gfa-text">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <FaLocationDot className="mt-1 h-3.5 w-3.5 shrink-0 text-gfa-accent" />
                <span>Burj Al Salam, Sheikh Zayed Road, Dubai</span>
              </li>
              <li>
                <a
                  href="tel:+97092367588"
                  className="inline-flex items-center gap-2.5 hover:text-gfa-text"
                >
                  <FaPhone className="h-3.5 w-3.5 text-gfa-accent" />
                  <span>+970 92 367 588</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@gfa-ps.com"
                  className="inline-flex items-center gap-2.5 hover:text-gfa-text"
                >
                  <FaEnvelope className="h-3.5 w-3.5 text-gfa-accent" />
                  <span>info@gfa-ps.com</span>
                </a>
              </li>
            </ul>

            <div className="mt-5 flex gap-2.5">
              {SOCIALS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-gfa-line bg-white text-gfa-text transition hover:-translate-y-0.5 hover:border-gfa-accent/40 hover:text-gfa-accent hover:shadow-glow-sm"
                    aria-label={item.label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-gfa-line pt-5 text-xs sm:flex-row sm:items-center">
          <p>© {year} Ghadeer Future Accelerators. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#" className="hover:text-gfa-text">
              Privacy
            </a>
            <a href="#" className="hover:text-gfa-text">
              Terms
            </a>
            <a href="#" className="hover:text-gfa-text">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
