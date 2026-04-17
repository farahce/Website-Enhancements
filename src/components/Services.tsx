import { motion } from "framer-motion";
import {
  FaBrain,
  FaChartLine,
  FaCloud,
  FaCode,
  FaShield,
} from "react-icons/fa6";

const SERVICES = [
  {
    title: "AI Consultancy",
    description:
      "Roadmaps, automation opportunities, and practical AI solutions designed to improve how organizations make decisions and deliver value.",
    icon: FaBrain,
    tags: ["Strategy", "LLMs", "Automation"],
  },
  {
    title: "Digital Transformation",
    description:
      "Modernization programs covering workflows, cloud readiness, operational redesign, and the shift toward a more digital business model.",
    icon: FaCloud,
    tags: ["Cloud", "Workflows", "Change"],
  },
  {
    title: "Software Development",
    description:
      "Modern web, enterprise, and custom software delivery with a polished business-facing experience and strong engineering discipline.",
    icon: FaCode,
    tags: ["Web", "Mobile", "APIs"],
  },
  {
    title: "Cybersecurity",
    description:
      "Risk reduction, secure architecture, and digital resilience services that protect systems while supporting confident growth.",
    icon: FaShield,
    tags: ["Audits", "SOC-ready", "Resilience"],
  },
  {
    title: "Data Analytics",
    description:
      "Dashboards, business intelligence, and predictive insight that turn scattered data into clearer decisions and stronger performance.",
    icon: FaChartLine,
    tags: ["BI", "Dashboards", "Forecasting"],
  },
] as const;

const SHOWCASE_IMAGE =
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80";

export function Services() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 xl:grid-cols-[0.92fr_1.08fr]">
          <div>
            <span className="eyebrow">Services</span>
            <h2 className="mt-6 text-4xl text-gfa-text sm:text-5xl">
              A complete technology offering with a premium business presentation.
            </h2>
            <p className="mt-5 text-lg leading-8 text-gfa-muted">
              We help organizations improve how they operate, how they build, and how they
              show up to clients and markets. Every service is positioned to feel capable,
              current, and professionally executed.
            </p>

            <div className="mt-8 grid gap-4">
              {SERVICES.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.article
                    key={service.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: index * 0.05 }}
                    className="group glass-card panel-border hover-lift p-6"
                  >
                    <div className="flex items-start gap-5">
                      <span className="icon-ring h-14 w-14 shrink-0 text-gfa-accent">
                        <Icon className="h-6 w-6" />
                      </span>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-2xl text-gfa-text">{service.title}</h3>
                          <span className="reveal-arrow inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gfa-panel text-gfa-text opacity-60 group-hover:opacity-100">
                            →
                          </span>
                        </div>
                        <p className="mt-3 leading-7 text-gfa-muted">{service.description}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {service.tags.map((tag) => (
                            <span key={tag} className="chip">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="sticky top-28"
          >
            <div className="glass-card panel-border relative overflow-hidden">
              <img
                src={SHOWCASE_IMAGE}
                alt="Professional analytics dashboard and business performance monitoring"
                className="h-[740px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102132]/70 via-[#102132]/8 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-white sm:p-10">
                <p className="text-xs uppercase tracking-[0.28em] text-white/75">Business value</p>
                <h3 className="mt-4 max-w-md text-3xl font-bold leading-tight">
                  Technology that elevates both internal capability and market confidence.
                </h3>
                <p className="mt-4 max-w-lg leading-7 text-white/82">
                  The strongest websites and strongest services should say the same thing:
                  this company is modern, capable, and ready for serious work.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
