import { motion } from 'framer-motion';

import { useMemo } from 'react';

const ELEMENTS = ['💖', '✨', '🌸', '🧸', '🎀', '🦋', '⭐', '🫧'];

export const ParticleBackground = () => {
  const particles = useMemo(() => {
    // Generate static initial values to avoid hydration mismatch and jumping
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      element: ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)],
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 2 + 1, // scale
      duration: Math.random() * 20 + 20, // 20-40s
      delay: Math.random() * -40, // random start time
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-cream-100 to-lavender-100 opacity-80" />
      
      {/* Floating Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute text-2xl"
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{
            x: [0, Math.random() * 100 - 50, 0],
            y: ['0vh', '-100vh'],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
          style={{
            left: p.left,
            top: p.top, // Start random, will drift up due to translateY
            scale: p.size,
            filter: 'blur(0.5px)',
          }}
        >
          {p.element}
        </motion.div>
      ))}
    </div>
  );
};
