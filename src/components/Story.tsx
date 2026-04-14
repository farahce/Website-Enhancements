import { motion } from "framer-motion";

const STORY_IMAGE =
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80";

const HIGHLIGHTS = [
  "Corporate-ready design language and communication",
  "Advisory, implementation, and capability building in one partner",
  "Strong regional understanding with a global business feel",
] as const;

export function Story() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="glass-card panel-border relative overflow-hidden"
          >
            <img
              src={STORY_IMAGE}
              alt="Modern office space reflecting a premium technology brand"
              className="h-[540px] w-full object-cover"
            />
            <div className="image-overlay absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <p className="text-xs uppercase tracking-[0.28em] text-white/80">About GFA</p>
              <p className="mt-3 max-w-md text-3xl font-bold leading-tight">
                Built to help organizations look forward and move decisively.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.08 }}
          >
            <span className="eyebrow">About us</span>
            <h2 className="mt-6 text-4xl leading-tight text-gfa-text sm:text-5xl">
              A more professional digital future starts with a stronger partner.
            </h2>
            <p className="mt-6 text-lg leading-8 text-gfa-muted">
              Ghadeer Future Accelerators was founded to turn local talent, regional insight,
              and modern technology thinking into meaningful business progress. From Palestine
              to the Gulf, we support organizations that need more than services alone. They
              need clarity, confidence, and a partner that presents itself at a high level.
            </p>
            <p className="mt-4 text-lg leading-8 text-gfa-muted">
              Our work combines digital strategy, software execution, cybersecurity readiness,
              and high-value advisory to help companies modernize how they operate and how they
              are perceived in the market.
            </p>

            <div className="mt-8 grid gap-4">
              {HIGHLIGHTS.map((item) => (
                <div key={item} className="glass-card panel-border flex items-start gap-4 p-5">
                  <span className="mt-1 h-3 w-3 rounded-full bg-gfa-gold" />
                  <p className="leading-7 text-gfa-text">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
