import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const PARTNERS = ["IDEAL", "GC6", "REACL", "KNR", "Mirage", "SHAI"] as const;

const STATS = [
  { value: 50, suffix: "+", label: "Clients" },
  { value: 5, suffix: "", label: "Countries" },
  { value: 100, suffix: "+", label: "Projects" },
] as const;

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1200;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <div ref={ref} className="glass-card panel-border hover-lift p-8 text-center">
      <p className="stat-number text-6xl sm:text-7xl">
        {display}
        {suffix}
      </p>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.28em] text-gfa-muted">
        {label}
      </p>
    </div>
  );
}

export function Partners() {
  const row = [...PARTNERS, ...PARTNERS];

  return (
    <section className="relative py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Clients and partners</span>
          <h2 className="mt-6 text-4xl text-gfa-text sm:text-5xl">
            Trusted relationships help serious brands look even stronger.
          </h2>
          <p className="mt-5 text-lg leading-8 text-gfa-muted">
            A professional website should signal trust, scale, and stability. These numbers and
            partner references support that story.
          </p>
        </div>

        <div className="marquee-pause marquee-fade mt-12 overflow-hidden rounded-[30px] border border-gfa-line bg-white py-7 shadow-glow-sm">
          <div className="flex w-max animate-marquee items-center gap-4 px-6">
            {row.map((name, index) => (
              <div
                key={`${name}-${index}`}
                className="group flex h-16 min-w-[170px] items-center justify-center rounded-[22px] border border-transparent bg-gfa-panel px-6 font-display text-lg font-bold text-gfa-text transition hover:border-gfa-line hover:bg-white hover:text-gfa-accent"
              >
                {name}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {STATS.map((stat) => (
            <Counter key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
