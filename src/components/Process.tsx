import { motion } from "framer-motion";
import { FaCompass, FaPenRuler, FaRocket, FaSeedling } from "react-icons/fa6";

const STEPS = [
  {
    title: "Discover",
    icon: FaCompass,
    text: "We start with a structured workshop to map your goals, constraints, and current technology landscape — so we agree on what success looks like before we touch a single line of code.",
  },
  {
    title: "Design",
    icon: FaPenRuler,
    text: "Architecture, user flows, and brand-aware interfaces are shaped together. You see the plan, the priorities, and the trade-offs before we commit to delivery.",
  },
  {
    title: "Deliver",
    icon: FaRocket,
    text: "Senior engineers ship in focused increments with clear milestones, demo days, and quality gates. Progress is visible every week, never behind a curtain.",
  },
  {
    title: "Grow",
    icon: FaSeedling,
    text: "After launch we continue to measure, iterate, and harden. Performance, security, and adoption are tracked so the work keeps producing returns.",
  },
] as const;

export function Process() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">How we work</span>
          <h2 className="mt-6 text-4xl text-gfa-text sm:text-5xl">
            A delivery method built for clarity, speed, and trust.
          </h2>
          <p className="mt-5 text-lg leading-8 text-gfa-muted">
            Every engagement follows the same disciplined arc. You always know what we are
            doing, why, and what comes next.
          </p>
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[58px] hidden h-px bg-gradient-to-r from-transparent via-gfa-line to-transparent lg:block"
          />

          <div className="grid gap-6 lg:grid-cols-4">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.article
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: index * 0.08 }}
                  className="group glass-card panel-border hover-lift relative p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="icon-ring h-14 w-14 text-gfa-accent">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-display text-3xl font-extrabold text-gfa-line">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 text-2xl text-gfa-text">{step.title}</h3>
                  <p className="mt-3 leading-7 text-gfa-muted">{step.text}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
