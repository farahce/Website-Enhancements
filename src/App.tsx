import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { Element } from "react-scroll";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Story } from "./components/Story";
import { Vision } from "./components/Vision";
import { Services } from "./components/Services";
import { Process } from "./components/Process";
import { Partners } from "./components/Partners";
import { Testimonials } from "./components/Testimonials";
import { Branches } from "./components/Branches";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { BackToTop } from "./components/BackToTop";
import { TechTraces } from "./components/TechTraces";

function SectionDivider() {
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="section-divider mx-auto max-w-7xl" />
    </div>
  );
}

type TrailParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
};

function BackgroundClickEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const particles: TrailParticle[] = [];
    const MAX_PARTICLES = 260;
    const TRAIL_CORE_RGB = "217, 236, 240";
    const TRAIL_MID_RGB = "200, 225, 231";
    const TRAIL_GLOW_RGB = "178, 210, 218";
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const addParticles = (x: number, y: number, amount: number) => {
      for (let i = 0; i < amount; i++) {
        const speed = Math.random() * 0.6 + 0.08;
        const angle = Math.random() * Math.PI * 2;
        particles.push({
          x: x + (Math.random() - 0.5) * 5,
          y: y + (Math.random() - 0.5) * 5,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 38 + Math.random() * 28,
          size: 2 + Math.random() * 2.8,
        });
      }

      if (particles.length > MAX_PARTICLES) {
        particles.splice(0, particles.length - MAX_PARTICLES);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") {
        return;
      }
      pointerRef.current = { x: event.clientX, y: event.clientY };
      const last = lastPointerRef.current ?? pointerRef.current;
      const dx = event.clientX - last.x;
      const dy = event.clientY - last.y;
      const distance = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.ceil(distance / 10));

      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        addParticles(last.x + dx * t, last.y + dy * t, 2);
      }

      lastPointerRef.current = { x: event.clientX, y: event.clientY };
    };

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.life += 1;

        const t = p.life / p.maxLife;
        if (t >= 1) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = (1 - t) * 0.34;
        const radius = p.size * (1 + t * 1.7);
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 3.7);
        gradient.addColorStop(0, `rgba(${TRAIL_CORE_RGB}, ${alpha})`);
        gradient.addColorStop(0.35, `rgba(${TRAIL_MID_RGB}, ${alpha * 0.72})`);
        gradient.addColorStop(0.7, `rgba(${TRAIL_GLOW_RGB}, ${alpha * 0.24})`);
        gradient.addColorStop(1, `rgba(${TRAIL_GLOW_RGB}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 3.1, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = window.requestAnimationFrame(render);
    };

    resize();
    render();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}

export default function App() {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="app"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="relative isolate min-h-screen"
      >
        <div className="pointer-events-none fixed inset-0 z-0 cool-bg-static" aria-hidden="true" />
        <BackgroundClickEffect />
        <div className="relative z-10">
        <Navbar />
        <main>
          <Element name="home" id="home" className="block">
            <Hero />
          </Element>
          <div className="relative">
            <TechTraces />
            <SectionDivider />
            <Element name="story" id="story" className="block">
              <Story />
            </Element>
            <SectionDivider />
            <Element name="vision" id="vision" className="block">
              <Vision />
            </Element>
            <SectionDivider />
            <Element name="services" id="services" className="block">
              <Services />
            </Element>
            <SectionDivider />
            <Element name="process" id="process" className="block">
              <Process />
            </Element>
            <SectionDivider />
            <Element name="partners" id="partners" className="block">
              <Partners />
            </Element>
            <SectionDivider />
            <Element name="testimonials" id="testimonials" className="block">
              <Testimonials />
            </Element>
            <SectionDivider />
            <Element name="branches" id="branches" className="block">
              <Branches />
            </Element>
            <SectionDivider />
            <Element name="contact" id="contact" className="block">
              <Contact />
            </Element>
          </div>
        </main>
        <Footer />
        <BackToTop />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
