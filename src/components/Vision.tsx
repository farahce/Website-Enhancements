import { motion } from "framer-motion";
import { FaArrowTrendUp, FaShieldHalved } from "react-icons/fa6";

const ITEMS = [
  {
    title: "Vision 2025-2030",
    icon: FaArrowTrendUp,
    text: "To become a regional and global force in AI and cybersecurity, driving innovation and shaping a secure digital future across the Arab world and beyond.",
  },
  {
    title: "Mission 2025-2027",
    icon: FaShieldHalved,
    text: "To deliver intelligent, secure, and scalable digital solutions tailored to the needs of Arab and global markets with resilience, precision, and measurable value.",
  },
] as const;

export function Vision() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 section-grid-bg opacity-10" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Vision and mission</span>
          <h2 className="mt-6 text-4xl text-gfa-text sm:text-5xl">
            Direction that feels ambitious and credible.
          </h2>
          <p className="mt-5 text-lg leading-8 text-gfa-muted">
            A premium technology company is not only defined by what it builds, but by how
            clearly it communicates where it is going.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.08 }}
                className="glass-card panel-border soft-surface p-8 sm:p-10"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-gfa-panel text-gfa-accent">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gfa-muted">
                    Strategic pillar
                  </span>
                </div>
                <h3 className="mt-8 text-3xl text-gfa-text">{item.title}</h3>
                <p className="mt-5 text-lg leading-8 text-gfa-muted">{item.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
