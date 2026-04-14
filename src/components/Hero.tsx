import { useEffect, useRef, useState } from "react";

const HERO_VIDEO_URL = "/hero-video.webm";
type Dot = { x: number; y: number; size: number; color: string };

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [zoomProgress, setZoomProgress] = useState(0);
  const [videoEnded, setVideoEnded] = useState(false);
  const [postEndRevealProgress, setPostEndRevealProgress] = useState(0);
  const endScrollYRef = useRef<number | null>(null);

  const MAX_ZOOM_PROGRESS = 1;
  const START_SCALE = 0.88;
  const END_SCALE = 2.1;
  const ZOOM_SPEED_MULTIPLIER = 3.5;
  const DOWNWARD_SHIFT_PX = 150;
  const RIGHT_SHIFT_PX = 24;
  const DOT_COLORS = ["#5a7c96", "#6b8ca7", "#7a9bb8", "#8aa8c4", "#4a6b85", "#9bb5cc"] as const;

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 2;
    }
  };

  const headlineLines = [
    ["Designing"],
    ["future-ready"],
    ["digital", "growth"],
    ["for", "ambitious"],
    ["organizations."],
  ] as const;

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
    const container = stickyRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    let dots: Dot[] = [];

    const createDots = () => {
      dots = [];
      for (let i = 0; i < 50; i += 1) {
        dots.push({
          x: Math.floor(Math.random() * canvas.width),
          y: Math.floor(Math.random() * canvas.height),
          size: Math.random() * 3 + 5,
          color: DOT_COLORS[Math.floor(Math.random() * DOT_COLORS.length)],
        });
      }
    };

    const drawDots = () => {
      for (const dot of dots) {
        ctx.fillStyle = dot.color;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const redraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawDots();
    };

    const resizeCanvas = () => {
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
      createDots();
      redraw();
    };

    const onMouseMove = (event: MouseEvent) => {
      redraw();
      const rect = container.getBoundingClientRect();
      const mouse = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };

      for (const dot of dots) {
        const distance = Math.hypot(mouse.x - dot.x, mouse.y - dot.y);
        if (distance < 300) {
          ctx.strokeStyle = dot.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(dot.x, dot.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    };

    const onMouseLeave = () => {
      redraw();
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[160vh]">
      <div ref={stickyRef} className="sticky top-0 h-screen overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundColor: "#f7f6f2",
          }}
        />
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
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
                  const totalWords = headlineLines.flat().length;
                  const visibleWordsAfterEnd = Math.floor(postEndRevealProgress * (totalWords - 1));
                  const isVisible = videoEnded && (wordOrder === 0 || wordOrder <= visibleWordsAfterEnd);
                  const isFutureReady = lineIndex === 1 && wordIndex === 0;

                  return (
                    <span
                      key={`${word}-${lineIndex}-${wordIndex}`}
                      className="inline-block transition-all duration-500 ease-out"
                      style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? "translateY(0)" : "translateY(24px)",
                        filter: isVisible ? "blur(0px)" : "blur(6px)",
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
      </div>
    </section>
  );
}
