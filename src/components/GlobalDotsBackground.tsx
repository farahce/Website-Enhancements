import { useEffect, useRef } from "react";

type Dot = {
  x: number;
  y: number;
  size: number;
  color: string;
};

const DOT_COUNT = 70;
const LINK_DISTANCE = 220;
const DOT_COLORS = ["#5a7c96", "#6b8ca7", "#7a9bb8", "#8aa8c4", "#4a6b85", "#9bb5cc"];

export function GlobalDotsBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const mouseRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const createDots = (width: number, height: number) => {
      dotsRef.current = Array.from({ length: DOT_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.8 + 2.5,
        color: DOT_COLORS[Math.floor(Math.random() * DOT_COLORS.length)],
      }));
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createDots(canvas.width, canvas.height);
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const dot of dotsRef.current) {
        ctx.beginPath();
        ctx.fillStyle = dot.color;
        ctx.globalAlpha = 0.5;
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        ctx.fill();
      }

      const mouse = mouseRef.current;
      if (mouse) {
        for (const dot of dotsRef.current) {
          const dx = mouse.x - dot.x;
          const dy = mouse.y - dot.y;
          const distance = Math.hypot(dx, dy);
          if (distance < LINK_DISTANCE) {
            ctx.beginPath();
            ctx.moveTo(dot.x, dot.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = dot.color;
            ctx.globalAlpha = (1 - distance / LINK_DISTANCE) * 0.55;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
    };

    const onMouseMove = (event: MouseEvent) => {
      mouseRef.current = { x: event.clientX, y: event.clientY };
      draw();
    };

    const onMouseLeave = () => {
      mouseRef.current = null;
      draw();
    };

    resize();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseout", onMouseLeave);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseout", onMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />;
}
