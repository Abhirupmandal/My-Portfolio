import { motion } from "framer-motion";
import { useMemo } from "react";

export default function RocketLoading() {
  // Memoize random positions to avoid re-renders causing jitter
  const stars = useMemo(() => Array.from({ length: 25 }, () => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
  })), []);

  const particles = useMemo(() => Array.from({ length: 16 }, (_, i) => i), []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[hsl(30_35%_85%)] overflow-hidden"
    >
      {/* Stars background */}
      <div className="absolute inset-0">
        {stars.map((s, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/60 rounded-full"
            style={{ left: `${s.left}%`, top: `${s.top}%` }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        ))}
      </div>

      {/* Rocket launch column (runs once, no desync) */}
      <motion.div
        initial={{ y: 240, opacity: 0 }}
        animate={{ y: -260, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
        className="relative z-10"
      >
        {/* Shake */}
        <motion.div
          animate={{ x: [-2, 2, -2, 2, 0], rotate: [-1, 1, -1, 1, 0] }}
          transition={{ duration: 0.12, repeat: Infinity }}
          className="relative w-[120px] mx-auto"
        >
          <svg width="120" height="160" viewBox="0 0 120 160" className="block mx-auto">
            <path
              d="M60 10C60 10 40 40 40 80C40 110 50 130 60 130C70 130 80 110 80 80C80 40 60 10 60 10Z"
              fill="hsl(30 35% 85%)"
              stroke="hsl(var(--primary))"
              strokeWidth="3"
            />
            <circle cx="60" cy="55" r="14" stroke="hsl(var(--primary))" strokeWidth="3" />
            <path d="M40 90C25 90 22 115 28 122L40 112V90Z" fill="hsl(var(--primary))" />
            <path d="M80 90C95 90 98 115 92 122L80 112V90Z" fill="hsl(var(--primary))" />
            <rect x="48" y="120" width="24" height="14" fill="hsl(var(--accent))" />
          </svg>

          {/* Main flame – locked to engine */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 top-full pointer-events-none"
            style={{ transformOrigin: "center top" }}
            animate={{
              scaleY: [1, 1.6, 1.2, 1.8, 1],
              scaleX: [1, 0.9, 1.1, 0.95, 1],
            }}
            transition={{ duration: 0.18, repeat: Infinity }}
          >
            <div className="w-10 h-28 bg-gradient-to-b from-primary via-primary/70 to-transparent rounded-full blur-sm" />
            <div className="absolute inset-x-2 top-4 h-20 bg-gradient-to-b from-[hsl(30_35%_85%)] to-transparent rounded-full blur-sm" />
            <div className="absolute inset-x-4 top-8 h-14 bg-white/80 rounded-full blur-sm" />
          </motion.div>

          {/* Exhaust particles – anchored to engine */}
          {particles.map((i) => (
            <motion.div
              key={i}
              className="absolute left-1/2 top-full w-2 h-2 bg-primary rounded-full"
              initial={{ y: 0, opacity: 1 }}
              animate={{
                y: [0, 140],
                x: [(i - 8) * 4, (i - 8) * 14],
                opacity: [1, 0],
                scale: [1, 0.2],
              }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.04 }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Smoke floor */}
      <motion.div
        className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-primary/40 via-primary/20 to-transparent"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      />

      {/* Text */}
      <div className="absolute bottom-24 text-primary font-mono text-lg tracking-widest">
        Launching…
      </div>
    </motion.div>
  );
}
