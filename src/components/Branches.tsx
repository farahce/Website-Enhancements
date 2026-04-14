import { motion } from "framer-motion";
import { FaLocationDot } from "react-icons/fa6";

const OFFICES = [
  {
    name: "Dubai, UAE",
    type: "Head Office",
    address: "25th floor, Signature Office, Burj Al Salam, Sheikh Zayed Road",
    top: "38%",
    left: "63%",
  },
  {
    name: "Palestine",
    type: "Regional Office",
    address: "Nablus operational presence",
    top: "32%",
    left: "56%",
  },
  {
    name: "Jordan",
    type: "Regional Office",
    address: "Regional market support",
    top: "34%",
    left: "58%",
  },
  {
    name: "KSA",
    type: "Regional Office",
    address: "Kingdom coverage and partnerships",
    top: "36%",
    left: "60%",
  },
  {
    name: "India",
    type: "Regional Office",
    address: "Strategic delivery network",
    top: "46%",
    left: "74%",
  },
] as const;

export function Branches() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Locations</span>
          <h2 className="mt-6 text-4xl text-gfa-text sm:text-5xl">
            A modern location section with a real map and regional presence.
          </h2>
          <p className="mt-5 text-lg leading-8 text-gfa-muted">
            This section now feels more professional and useful for customers by combining a
            map view with a clear list of offices and regional reach.
          </p>
        </div>

        <div className="mt-14 grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            className="glass-card panel-border overflow-hidden p-3"
          >
            <div className="relative overflow-hidden rounded-[26px]">
              <iframe
                title="Ghadeer Future Accelerators office map"
                src="https://www.google.com/maps?q=Burj%20Al%20Salam%2C%20Sheikh%20Zayed%20Road%2C%20Dubai&z=4&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[560px] w-full"
              />

              <div className="pointer-events-none absolute inset-0 hidden xl:block">
                {OFFICES.map((office) => (
                  <div key={office.name} className="absolute" style={{ top: office.top, left: office.left }}>
                    <span className="map-dot" />
                    <span className="ml-5 rounded-full border border-white/70 bg-white/86 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gfa-text backdrop-blur-md">
                      {office.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.08 }}
            className="grid gap-4"
          >
            {OFFICES.map((office) => (
              <article key={office.name} className="glass-card panel-border p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-gfa-panel text-gfa-accent">
                    <FaLocationDot className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl text-gfa-text">{office.name}</h3>
                      <span className="rounded-full bg-gfa-panel px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-gfa-muted">
                        {office.type}
                      </span>
                    </div>
                    <p className="mt-3 leading-7 text-gfa-muted">{office.address}</p>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
