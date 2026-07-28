import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

export const EndingSection = () => {
  const [sent, setSent] = useState(false);

  const handleSendLove = () => {
    setSent(true);

    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#FFD6E8', '#E7D7FF', '#FFF8F1', '#DFF6FF', '#DDF7E5']
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#FFD6E8', '#E7D7FF', '#FFF8F1', '#DFF6FF', '#DDF7E5']
      });
    }, 250);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative z-20 px-4 bg-gradient-to-b from-transparent to-[#1a1a2e] overflow-hidden">
      
      {/* Moon and Stars Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-32 h-32 bg-cream-100 rounded-full blur-sm opacity-80 shadow-[0_0_50px_20px_rgba(255,248,241,0.5)]" />
        
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center z-10"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-200 to-lavender-100 mb-12 drop-shadow-lg">
          "Some friendships are written in the stars."
        </h2>

        {!sent ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSendLove}
            className="px-10 py-5 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-2xl font-bold rounded-full shadow-[0_0_30px_rgba(236,72,153,0.5)] hover:shadow-[0_0_50px_rgba(236,72,153,0.8)] transition-all flex items-center justify-center gap-3 mx-auto"
          >
            💖 Send Love
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center"
          >
            <div className="text-6xl mb-6 animate-bounce">💖</div>
            <h3 className="text-4xl font-bold text-white mb-4">Happy Friendship Day!</h3>
            <p className="text-xl text-gray-300">Thank you for being an amazing friend.</p>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};
