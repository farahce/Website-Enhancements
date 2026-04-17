import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaArrowUpRightFromSquare,
  FaClock,
  FaEnvelope,
  FaLocationDot,
  FaPhone,
} from "react-icons/fa6";

type Office = {
  id: string;
  name: string;
  country: string;
  type: "Head Office" | "Regional Office" | "Delivery Hub";
  flag: string;
  address: string;
  phone?: string;
  email?: string;
  hours: string;
  mapQuery: string;
  highlights: readonly string[];
};

const OFFICES: readonly Office[] = [
  {
    id: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    type: "Head Office",
    flag: "🇦🇪",
    address: "25th Floor, Signature Office, Burj Al Salam, Sheikh Zayed Road",
    phone: "+971 4 000 0000",
    email: "uae@gfa-ps.com",
    hours: "Sun – Thu · 9:00 – 18:00 GST",
    mapQuery: "Burj Al Salam, Sheikh Zayed Road, Dubai",
    highlights: ["Executive HQ", "Client success", "Regional partnerships"],
  },
  {
    id: "palestine",
    name: "Nablus",
    country: "Palestine",
    type: "Regional Office",
    flag: "🇵🇸",
    address: "Rafidia Main Street, Nablus",
    phone: "+970 92 367 588",
    email: "info@gfa-ps.com",
    hours: "Sun – Thu · 9:00 – 17:00 EET",
    mapQuery: "Rafidia, Nablus, Palestine",
    highlights: ["Engineering hub", "AI & data team", "R&D"],
  },
  {
    id: "ksa",
    name: "Riyadh",
    country: "Saudi Arabia",
    type: "Regional Office",
    flag: "🇸🇦",
    address: "King Fahd Road, Olaya District, Riyadh",
    phone: "+966 11 000 0000",
    email: "ksa@gfa-ps.com",
    hours: "Sun – Thu · 9:00 – 18:00 AST",
    mapQuery: "King Fahd Road, Olaya, Riyadh, Saudi Arabia",
    highlights: ["Kingdom coverage", "Vision 2030 partners", "Public sector"],
  },
  {
    id: "jordan",
    name: "Amman",
    country: "Jordan",
    type: "Regional Office",
    flag: "🇯🇴",
    address: "Mecca Street, Amman",
    phone: "+962 6 000 0000",
    email: "jo@gfa-ps.com",
    hours: "Sun – Thu · 9:00 – 17:00 EET",
    mapQuery: "Mecca Street, Amman, Jordan",
    highlights: ["Levant operations", "Talent pipeline", "Advisory"],
  },
  {
    id: "india",
    name: "Bengaluru",
    country: "India",
    type: "Delivery Hub",
    flag: "🇮🇳",
    address: "Outer Ring Road, Bengaluru",
    phone: "+91 80 0000 0000",
    email: "in@gfa-ps.com",
    hours: "Mon – Fri · 9:30 – 18:30 IST",
    mapQuery: "Outer Ring Road, Bengaluru, India",
    highlights: ["Global delivery", "Engineering scale", "24/7 coverage"],
  },
];

const STATS = [
  { value: "5", label: "Countries" },
  { value: "5", label: "Offices" },
  { value: "24/7", label: "Coverage" },
  { value: "3", label: "Time zones" },
] as const;

function buildMapSrc(query: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`;
}

export function Branches() {
  const [activeId, setActiveId] = useState<Office["id"]>(OFFICES[0].id);
  const active = OFFICES.find((office) => office.id === activeId) ?? OFFICES[0];

  return (
    <section className="relative py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Locations</span>
          <h2 className="mt-6 text-4xl text-gfa-text sm:text-5xl">
            One team. Five countries. Always close to you.
          </h2>
          <p className="mt-5 text-lg leading-8 text-gfa-muted">
            Pick an office to explore where we operate. Every location is staffed with the same
            disciplined delivery and the same quality bar.
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass-card panel-border hover-lift flex items-center justify-between p-5"
            >
              <span className="stat-number text-4xl">{stat.value}</span>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gfa-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="glass-card panel-border overflow-hidden p-3"
          >
            <div className="relative overflow-hidden rounded-[26px]">
              <iframe
                key={active.id}
                title={`Map of ${active.name} office`}
                src={buildMapSrc(active.mapQuery)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[420px] w-full sm:h-[520px] lg:h-[600px]"
              />

              <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gfa-text shadow-glow-sm backdrop-blur-md">
                <span className="text-base leading-none" aria-hidden="true">
                  {active.flag}
                </span>
                <span>{active.country}</span>
              </div>

              <div className="pointer-events-none absolute right-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-gfa-accent shadow-glow-sm backdrop-blur-md">
                {active.type}
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <div className="pointer-events-auto rounded-[20px] border border-white/60 bg-white/92 p-4 shadow-glow-sm backdrop-blur-md sm:p-5">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gfa-muted">
                        Currently viewing
                      </p>
                      <p className="mt-1 font-display text-2xl font-bold text-gfa-text">
                        {active.name}, {active.country}
                      </p>
                    </div>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(active.mapQuery)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full bg-gfa-text px-4 py-2.5 text-xs font-bold uppercase tracking-[0.22em] text-white shadow-[0_10px_24px_rgba(16,33,50,0.18)] transition hover:shadow-[0_14px_30px_rgba(29,78,216,0.28)]"
                    >
                      <span>Get directions</span>
                      <FaArrowUpRightFromSquare className="h-3 w-3 reveal-arrow" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-3">
            {OFFICES.map((office) => {
              const isActive = office.id === activeId;
              return (
                <motion.button
                  type="button"
                  key={office.id}
                  onClick={() => setActiveId(office.id)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  className={`glass-card panel-border hover-lift group w-full text-left transition-all duration-300 ${
                    isActive
                      ? "ring-2 ring-gfa-glow/40 shadow-[0_24px_60px_rgba(29,78,216,0.18)]"
                      : ""
                  }`}
                  aria-pressed={isActive}
                >
                  <div className="flex items-start gap-4 p-5 sm:p-6">
                    <span
                      className={`icon-ring h-12 w-12 shrink-0 text-xl ${
                        isActive ? "text-gfa-glow" : "text-gfa-accent"
                      }`}
                      aria-hidden="true"
                    >
                      {office.flag}
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl font-bold text-gfa-text">
                          {office.name}
                          <span className="ml-2 text-base font-semibold text-gfa-muted">
                            · {office.country}
                          </span>
                        </h3>
                        <span
                          className={`rounded-full px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em] ${
                            office.type === "Head Office"
                              ? "bg-gfa-text text-white"
                              : "bg-gfa-panel text-gfa-muted"
                          }`}
                        >
                          {office.type}
                        </span>
                      </div>

                      <div className="mt-3 flex items-start gap-2 text-sm leading-6 text-gfa-muted">
                        <FaLocationDot className="mt-1 h-3.5 w-3.5 shrink-0 text-gfa-accent" />
                        <span>{office.address}</span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gfa-muted">
                        {office.phone && (
                          <a
                            href={`tel:${office.phone.replace(/\s/g, "")}`}
                            onClick={(event) => event.stopPropagation()}
                            className="inline-flex items-center gap-2 hover:text-gfa-text"
                          >
                            <FaPhone className="h-3 w-3 text-gfa-accent" />
                            <span>{office.phone}</span>
                          </a>
                        )}
                        {office.email && (
                          <a
                            href={`mailto:${office.email}`}
                            onClick={(event) => event.stopPropagation()}
                            className="inline-flex items-center gap-2 hover:text-gfa-text"
                          >
                            <FaEnvelope className="h-3 w-3 text-gfa-accent" />
                            <span>{office.email}</span>
                          </a>
                        )}
                        <span className="inline-flex items-center gap-2">
                          <FaClock className="h-3 w-3 text-gfa-accent" />
                          <span>{office.hours}</span>
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {office.highlights.map((tag) => (
                          <span key={tag} className="chip">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
