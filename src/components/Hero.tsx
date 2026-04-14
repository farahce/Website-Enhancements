import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { HiArrowUpRight } from "react-icons/hi2";

const METRICS = [
  { value: "50+", label: "client engagements" },
  { value: "100+", label: "delivery initiatives" },
  { value: "5", label: "regional markets" },
] as const;

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28">
      <div className="pointer-events-none absolute inset-0 section-grid-bg opacity-20" />
      <div className="absolute -left-16 top-24 h-72 w-72 rounded-full bg-emerald-100 blur-3xl" />
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-100 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="eyebrow"
            >
              Premium technology consulting and delivery
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-7 max-w-3xl text-5xl leading-[0.94] text-gfa-text sm:text-6xl lg:text-hero"
            >
              Designing <span className="text-gradient">future-ready</span> digital growth for
              ambitious organizations.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-7 max-w-2xl text-lg leading-8 text-gfa-muted sm:text-xl"
            >
              Ghadeer Future Accelerators helps businesses elevate their technology presence
              through AI consulting, cybersecurity, software delivery, and transformation
              programs shaped for real regional markets.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link
                to="contact"
                href="#contact"
                smooth
                offset={-88}
                duration={600}
                className="inline-flex items-center gap-2 rounded-full bg-gfa-text px-7 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white"
              >
                Start a project
                <HiArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="services"
                href="#services"
                smooth
                offset={-88}
                duration={600}
                className="inline-flex items-center rounded-full border border-gfa-line bg-white px-7 py-4 text-sm font-bold uppercase tracking-[0.2em] text-gfa-text"
              >
                Explore services
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3"
            >
              {METRICS.map((item) => (
                <div key={item.label} className="glass-card panel-border p-5">
                  <p className="text-3xl font-bold text-gfa-text">{item.value}</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.2em] text-gfa-muted">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <div className="glass-card panel-border relative overflow-hidden sm:row-span-2">
              <img
                src={HERO_IMAGES[0]}
                alt="Executive meeting and strategy workshop"
                className="h-full min-h-[440px] w-full object-cover"
              />
              <div className="image-overlay absolute inset-0" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs uppercase tracking-[0.28em] text-white/80">Technology strategy</p>
                <p className="mt-3 max-w-xs text-2xl font-bold leading-tight">
                  Executive-grade consulting with delivery depth.
                </p>
              </div>
            </div>

            <div className="glass-card panel-border relative overflow-hidden">
              <img
                src={HERO_IMAGES[1]}
                alt="Product and software team collaboration"
                className="h-[214px] w-full object-cover"
              />
            </div>

            <div className="glass-card panel-border soft-surface p-6">
              <p className="text-xs uppercase tracking-[0.26em] text-gfa-accent">Regional focus</p>
              <p className="mt-4 text-2xl font-bold text-gfa-text">Palestine, UAE, KSA, Jordan, India</p>
              <p className="mt-4 leading-7 text-gfa-muted">
                Local understanding combined with modern execution standards and a premium
                business presentation.
              </p>
            </div>

            <div className="glass-card panel-border relative overflow-hidden sm:col-span-2">
              <img
                src={HERO_IMAGES[2]}
                alt="Professional technology training and collaboration"
                className="h-[220px] w-full object-cover"
              />
              <div className="image-overlay absolute inset-0" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
