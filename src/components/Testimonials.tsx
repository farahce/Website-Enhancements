import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa6";

const TESTIMONIALS = [
  {
    quote:
      "GFA didn't just deliver a platform — they reset how we think about digital. The team felt like an extension of ours, and the result lifted our brand to a noticeably more serious level.",
    name: "Director of Operations",
    company: "IDEAL",
    initials: "ID",
  },
  {
    quote:
      "What stood out was the discipline. Clear milestones, weekly demos, no surprises. We finally had a technology partner who communicated like a business partner.",
    name: "Chief Technology Officer",
    company: "GC6",
    initials: "GC",
  },
  {
    quote:
      "Their cybersecurity audit was the most thorough we have ever received. The recommendations were practical, prioritized, and made our board genuinely confident.",
    name: "Head of Risk",
    company: "REACL",
    initials: "RE",
  },
] as const;

export function Testimonials() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">What clients say</span>
          <h2 className="mt-6 text-4xl text-gfa-text sm:text-5xl">
            Trusted by leaders who needed more than a vendor.
          </h2>
          <p className="mt-5 text-lg leading-8 text-gfa-muted">
            The strongest endorsement of a technology partner is the words of the people who
            depend on them.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <motion.figure
              key={item.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: index * 0.08 }}
              className="glass-card panel-border hover-lift relative flex h-full flex-col p-8 sm:p-9"
            >
              <span
                aria-hidden="true"
                className="quote-mark pointer-events-none absolute -top-2 left-6 select-none font-display text-[7rem]"
              >
                &ldquo;
              </span>

              <div className="mt-6 flex items-center gap-1 text-gfa-gold">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <FaStar key={starIndex} className="h-4 w-4" />
                ))}
              </div>

              <blockquote className="mt-5 flex-1 text-lg leading-8 text-gfa-text">
                {item.quote}
              </blockquote>

              <figcaption className="mt-7 flex items-center gap-4 border-t border-gfa-line pt-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gfa-accent/15 via-gfa-glow/15 to-gfa-gold/20 font-display text-sm font-bold text-gfa-text">
                  {item.initials}
                </span>
                <div>
                  <p className="font-display text-base font-bold text-gfa-text">{item.name}</p>
                  <p className="text-sm text-gfa-muted">{item.company}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
