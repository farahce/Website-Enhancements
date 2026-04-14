import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { animateScroll } from "react-scroll";
import { HiArrowUp } from "react-icons/hi";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-gfa-line bg-gfa-card/80 text-gfa-glow shadow-glow-sm backdrop-blur-md transition hover:border-gfa-accent/50 hover:shadow-glow"
          aria-label="Back to top"
          onClick={() =>
            animateScroll.scrollToTop({ duration: 700, smooth: "easeInOutQuad" })
          }
        >
          <HiArrowUp className="h-6 w-6" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
