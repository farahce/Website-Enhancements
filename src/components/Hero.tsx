import { useEffect, useRef, useState } from "react";

const HERO_VIDEO_URL = "/hero-video.webm";
const HERO_FEATURES = [
  { src: "/hero/analytics-dashboard.png", title: "Analytics", subtitle: "Real-time visibility" },
  { src: "/hero/workshop-notes.png", title: "Planning", subtitle: "Clear action boards" },
  { src: "/hero/team-report.png", title: "Reporting", subtitle: "Data-driven direction" },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [zoomProgress, setZoomProgress] = useState(0);
  const [videoEnded, setVideoEnded] = useState(false);
  const [postEndRevealProgress, setPostEndRevealProgress] = useState(0);
  const [autoRevealProgress, setAutoRevealProgress] = useState(0);
  const endScrollYRef = useRef<number | null>(null);

  const MAX_ZOOM_PROGRESS = 1;
  const START_SCALE = 0.88;
  const END_SCALE = 2.1;
  const ZOOM_SPEED_MULTIPLIER = 3.5;
  const DOWNWARD_SHIFT_PX = 150;
  const RIGHT_SHIFT_PX = 24;

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 2;
    }
  };

  const headlineLines = [
    ["Designing"],
    ["future", "ready"],
    ["digital", "growth"],
    ["for", "ambitious"],
    ["organizations."],
  ] as const;
  const totalWords = headlineLines.flat().length;
  const digitalWordOrder = 2;
  const digitalWordStartProgress = digitalWordOrder / Math.max(1, totalWords - 1);
  const overallRevealProgress = Math.max(postEndRevealProgress, autoRevealProgress);
  const showWithGFA = videoEnded && overallRevealProgress >= 0.4 && postEndRevealProgress <= 0.01;

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) {
        return;
      }

      const rect = section.getBoundingClientRect();
      const maxScrollableDistance = Math.max(1, section.offsetHeight - window.innerHeight);
      const current = Math.min(maxScrollableDistance, Math.max(0, -rect.top));
      const progress = Math.min(
        MAX_ZOOM_PROGRESS,
        Math.max(0, (current / maxScrollableDistance) * ZOOM_SPEED_MULTIPLIER),
      );

      setZoomProgress(progress);

      if (endScrollYRef.current !== null) {
        const revealDistance = 520;
        const afterEnd = Math.max(0, window.scrollY - endScrollYRef.current);
        setPostEndRevealProgress(Math.min(1, afterEnd / revealDistance));
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!videoEnded) {
      setAutoRevealProgress(0);
      return;
    }

    const start = performance.now();
    const duration = 600;
    // Reach beyond the "ready" threshold so it becomes fully sharp without requiring scroll.
    const targetProgress = 0.42;
    let frameId = 0;

    const animate = (now: number) => {
      const elapsed = now - start;
      const t = Math.max(0, Math.min(1, elapsed / duration));
      setAutoRevealProgress(t * targetProgress);
      if (t < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [videoEnded]);

  return (
    <section ref={sectionRef} className="relative h-[160vh]">
      <div ref={stickyRef} className="sticky top-0 h-screen overflow-hidden">
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-aurora" />
        </div>
        <div className="hero-frame" aria-hidden="true" />
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={() => {
            setVideoEnded(true);
            endScrollYRef.current = window.scrollY;
            setPostEndRevealProgress(0);
          }}
          className="absolute left-1/2 top-1/2 h-full w-full object-cover object-center origin-center transition-transform duration-150 ease-out will-change-transform"
          style={{
            transformOrigin: "center center",
            opacity: 0.9,
            transform: `translate(calc(-50% + ${RIGHT_SHIFT_PX}px), calc(-50% + ${zoomProgress * DOWNWARD_SHIFT_PX}px)) scale(${START_SCALE + zoomProgress * (END_SCALE - START_SCALE)})`,
          }}
        >
          <source src={HERO_VIDEO_URL} type="video/webm" />
        </video>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-8 sm:px-14 lg:px-20">
          <h1
            className="flex flex-col gap-1 text-left text-5xl font-extrabold leading-tight sm:text-7xl lg:text-8xl"
            style={{
              color: "#102132",
              transform: `translateX(${-postEndRevealProgress * 22}vw)`,
              transition: "transform 180ms linear",
            }}
          >
            {headlineLines.map((line, lineIndex) => (
              <span key={`line-${lineIndex}`} className="block">
                {line.map((word, wordIndex) => {
                  const wordOrder =
                    headlineLines.slice(0, lineIndex).reduce((count, row) => count + row.length, 0) +
                    wordIndex;
                  let revealStart = 0;
                  if (wordOrder === 0) {
                    revealStart = 0;
                  } else if (wordOrder === 1) {
                    revealStart = 0.12;
                  } else if (wordOrder === 2) {
                    revealStart = 0.24;
                  } else {
                    const remainingWordCount = Math.max(1, totalWords - 3);
                    const remainingWordsStart = 0.48;
                    const revealDuration = 0.16;
                    const latestStart = 1 - revealDuration;
                    const remainingSlots = Math.max(1, remainingWordCount - 1);
                    const step = (latestStart - remainingWordsStart) / remainingSlots;
                    revealStart = remainingWordsStart + (wordOrder - 3) * step;
                  }
                  const revealDuration = 0.16;
                  const wordRevealProgress = Math.max(
                    0,
                    Math.min(1, (overallRevealProgress - revealStart) / revealDuration),
                  );
                  const isVisible = videoEnded && wordRevealProgress > 0;
                  const isFutureReady = lineIndex === 1;

                  return (
                    <span
                      key={`${word}-${lineIndex}-${wordIndex}`}
                      className="inline-block transition-all duration-500 ease-out"
                      style={{
                        opacity: isVisible ? wordRevealProgress : 0,
                        transform: `translateY(${(1 - wordRevealProgress) * 24}px) scale(${0.86 + wordRevealProgress * 0.14})`,
                        filter: `blur(${(1 - wordRevealProgress) * 6}px)`,
                        ...(isFutureReady
                          ? {
                              backgroundImage:
                                "linear-gradient(90deg, #14b8a6 0%, #3b82f6 32%, #8b5cf6 66%, #f59e0b 100%)",
                              WebkitBackgroundClip: "text",
                              backgroundClip: "text",
                              color: "transparent",
                            }
                          : { color: "#102132" }),
                      }}
                    >
                      {word}
                      {wordIndex < line.length - 1 ? "\u00A0" : ""}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-[44vw] items-center pr-4 md:flex lg:pr-6">
          <div className="mr-8 mt-6 flex w-full max-w-[500px] flex-col gap-4 lg:mr-10 lg:mt-8">
            {HERO_FEATURES.map((feature, index) => {
              const revealStart = digitalWordStartProgress + index * 0.14;
              const revealEnd = revealStart + 0.18;
              const cardProgress = Math.max(
                0,
                Math.min(1, (postEndRevealProgress - revealStart) / Math.max(0.001, revealEnd - revealStart)),
              );
              const textProgress = Math.max(
                0,
                Math.min(1, (postEndRevealProgress - (revealStart + 0.06)) / Math.max(0.001, revealEnd - revealStart)),
              );
              const zoomDriftY = -zoomProgress * (22 + index * 7);
              const zoomScale = 1 + zoomProgress * 0.045;

              return (
                <div
                  key={feature.title}
                  className="p-0"
                  style={{
                    opacity: cardProgress,
                    transform: `translateY(${(1 - cardProgress) * 24 + zoomDriftY}px) scale(${(0.95 + cardProgress * 0.05) * zoomScale})`,
                    transition: "opacity 180ms linear, transform 180ms linear",
                    filter: `blur(${(1 - cardProgress) * 6}px)`,
                  }}
                >
                  <div className="overflow-hidden rounded-xl shadow-[0_18px_38px_rgba(16,33,50,0.2)]">
                    <img
                      src={feature.src}
                      alt={feature.title}
                      className="h-40 w-full object-cover brightness-[1.08] contrast-[1.04] lg:h-48"
                      loading="lazy"
                    />
                  </div>
                  <div
                    className="mt-2"
                    style={{
                      opacity: textProgress,
                      transform: `translateY(${(1 - textProgress) * 18}px)`,
                      transition: "opacity 180ms linear, transform 180ms linear",
                      filter: `blur(${(1 - textProgress) * 5}px)`,
                    }}
                  >
                    <p className="text-sm font-semibold tracking-[0.08em] text-[#102132]">{feature.title}</p>
                    <p className="text-xs font-medium text-[#28516f]">{feature.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 bottom-8 z-30 flex flex-col items-center gap-3 transition-opacity duration-300"
          style={{ opacity: Math.max(0, 1 - zoomProgress * 2.4) }}
        >
          <div className="scroll-cue" aria-hidden="true" />
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#102132]/60">
            Scroll to explore
          </span>
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 bottom-24 z-20 hidden justify-center px-4 transition-opacity duration-300 md:flex"
          style={{ opacity: Math.max(0, 1 - zoomProgress * 1.6) }}
        >
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-full border border-white/40 bg-white/55 px-5 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.26em] text-[#102132]/75 shadow-[0_18px_40px_rgba(16,33,50,0.06)] backdrop-blur-md">
            <span>Trusted across</span>
            <span className="h-1 w-1 rounded-full bg-[#102132]/30" aria-hidden="true" />
            <span>UAE</span>
            <span className="h-1 w-1 rounded-full bg-[#102132]/30" aria-hidden="true" />
            <span>KSA</span>
            <span className="h-1 w-1 rounded-full bg-[#102132]/30" aria-hidden="true" />
            <span>Palestine</span>
            <span className="h-1 w-1 rounded-full bg-[#102132]/30" aria-hidden="true" />
            <span>Jordan</span>
            <span className="h-1 w-1 rounded-full bg-[#102132]/30" aria-hidden="true" />
            <span>India</span>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          <span
            className="absolute right-[31%] top-[46%] text-5xl font-extrabold leading-tight text-[#102132] transition-all duration-300 ease-out sm:text-7xl lg:text-8xl"
            style={{
              opacity: showWithGFA ? 1 : 0,
              transform: showWithGFA ? "translateY(0) scale(1)" : "translateY(8px) scale(0.95)",
              filter: showWithGFA ? "blur(0px)" : "blur(3px)",
            }}
          >
            <span
              className="inline-block transition-all duration-200 ease-out"
              style={{
                opacity: showWithGFA ? 1 : 0,
                transform: showWithGFA ? "translateY(0)" : "translateY(4px)",
              }}
            >
              with
            </span>
            <span
              className="ml-2 inline-block transition-all duration-200 ease-out"
              style={{
                opacity: showWithGFA ? 1 : 0,
                transform: showWithGFA ? "translateY(0)" : "translateY(4px)",
                transitionDelay: showWithGFA ? "140ms" : "0ms",
              }}
            >
              GFA
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
