import { Link } from "react-scroll";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const NAV = [
  { label: "Home", to: "home" },
  { label: "About", to: "story" },
  { label: "Vision", to: "vision" },
  { label: "Services", to: "services" },
  { label: "Partners", to: "partners" },
  { label: "Team", to: "team" },
  { label: "Locations", to: "branches" },
  { label: "Contact", to: "contact" },
] as const;

export function Footer() {
  return (
    <footer className="relative border-t border-gfa-line bg-white py-16 text-gfa-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gfa-panel">
                <img src="/assets/logo.png" alt="GFA" className="h-8 w-8 object-contain" />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-gfa-text">
                  Ghadeer Future Accelerators
                </p>
                <p className="text-sm">Empowering the Arab world through technology</p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-7">
              A light, polished corporate-tech presence that presents GFA with more confidence,
              stronger visuals, and a more premium customer impression.
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg text-gfa-text">Quick links</h3>
            <ul className="mt-5 grid grid-cols-2 gap-3 text-sm">
              {NAV.map((item) => (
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

          <div>
            <h3 className="font-display text-lg text-gfa-text">Follow</h3>
            <div className="mt-5 flex gap-3">
              {[
                { href: "https://linkedin.com", label: "LinkedIn", icon: FaLinkedin },
                { href: "https://instagram.com", label: "Instagram", icon: FaInstagram },
                { href: "https://x.com", label: "X", icon: FaXTwitter },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-gfa-panel text-gfa-text hover:text-gfa-accent"
                    aria-label={item.label}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gfa-line pt-6 text-sm">
          <p>© 2026 Ghadeer Future Accelerators. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
