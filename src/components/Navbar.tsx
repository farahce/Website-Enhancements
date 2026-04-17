import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-scroll";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const NAV = [
  { label: "Home", to: "home" },
  { label: "About", to: "story" },
  { label: "Vision", to: "vision" },
  { label: "Services", to: "services" },
  { label: "Partners", to: "partners" },
  { label: "Locations", to: "branches" },
  { label: "Contact", to: "contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoOk, setLogoOk] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? window.scrollY / docHeight : 0;
      setProgress(Math.max(0, Math.min(1, ratio)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6"
      >
        <div
          className={`mx-auto max-w-7xl rounded-full border px-4 transition-all duration-300 sm:px-6 ${
            scrolled
              ? "border-gfa-line bg-white/88 shadow-glow-sm backdrop-blur-xl"
              : "border-transparent bg-white/72 backdrop-blur-md"
          }`}
        >
          <nav className="flex h-[74px] items-center justify-between gap-6">
            <Link
              to="home"
              href="#home"
              smooth
              spy
              offset={-88}
              duration={600}
              className="flex cursor-pointer items-center gap-3"
              onClick={() => setMobileOpen(false)}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gfa-panel">
                {logoOk ? (
                  <img
                    src="/assets/logo.png"
                    alt="Ghadeer Future Accelerators"
                    className="h-7 w-7 object-contain"
                    onError={() => setLogoOk(false)}
                  />
                ) : (
                  <span className="font-display text-sm font-bold text-gfa-accent">GFA</span>
                )}
              </span>
              <div className="hidden sm:block">
                <p className="font-display text-sm font-bold uppercase tracking-[0.24em] text-gfa-text">
                  Ghadeer Future
                </p>
                <p className="text-xs text-gfa-muted">Accelerators</p>
              </div>
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    activeClass="nav-active"
                    to={item.to}
                    href={`#${item.to}`}
                    smooth
                    spy
                    offset={-88}
                    duration={600}
                    className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-gfa-muted hover:text-gfa-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to="contact"
              href="#contact"
              smooth
              offset={-88}
              duration={600}
              className="group hidden items-center gap-2 rounded-full bg-gfa-text px-5 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(16,33,50,0.18)] transition hover:shadow-[0_14px_30px_rgba(29,78,216,0.28)] lg:inline-flex"
            >
              <span>Let&apos;s talk</span>
              <span className="reveal-arrow inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[10px]">
                →
              </span>
            </Link>

            <button
              type="button"
              className="rounded-full bg-gfa-panel p-2 text-gfa-text lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <HiX className="h-6 w-6" /> : <HiMenuAlt3 className="h-6 w-6" />}
            </button>
          </nav>
          <div className="mx-3 -mt-px h-[2px] overflow-hidden rounded-full bg-transparent sm:mx-5">
            <div
              className="progress-bar h-full origin-left rounded-full transition-[transform] duration-150 ease-out"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>
      </motion.header>

      <style>{`
        .nav-active {
          color: #102132 !important;
          background: rgba(16, 33, 50, 0.06);
        }
        .nav-active-mobile {
          color: #102132 !important;
          background: rgba(16, 33, 50, 0.06);
        }
      `}</style>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-slate-900/25 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu overlay"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="fixed inset-y-0 right-0 z-50 flex w-[min(100%,360px)] flex-col bg-white p-6 shadow-glow"
            >
              <div className="mb-8 flex items-center justify-between">
                <p className="font-display text-lg font-bold text-gfa-text">Menu</p>
                <button
                  type="button"
                  className="rounded-full bg-gfa-panel p-2"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                >
                  <HiX className="h-5 w-5 text-gfa-text" />
                </button>
              </div>

              <ul className="space-y-2">
                {NAV.map((item, index) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      activeClass="nav-active-mobile"
                      to={item.to}
                      href={`#${item.to}`}
                      smooth
                      spy
                      offset={-88}
                      duration={600}
                      className="block cursor-pointer rounded-[22px] px-4 py-3 text-base font-semibold text-gfa-muted"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <Link
                to="contact"
                href="#contact"
                smooth
                offset={-88}
                duration={600}
                className="mt-auto rounded-full bg-gfa-text px-5 py-4 text-center text-sm font-bold text-white"
                onClick={() => setMobileOpen(false)}
              >
                Request a meeting
              </Link>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
