import { motion } from 'framer-motion';
import { Gift } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useState } from 'react';

export const HeroSection = ({ onNext }: { onNext: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenGift = () => {
    setIsOpen(true);
    
    // Confetti explosion
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FFD6E8', '#E7D7FF', '#FFF8F1', '#DFF6FF', '#DDF7E5']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FFD6E8', '#E7D7FF', '#FFF8F1', '#DFF6FF', '#DDF7E5']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    setTimeout(() => {
      onNext();
    }, 2000); // Transition after 2 seconds
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <motion.h1 
          className="text-5xl md:text-7xl font-extrabold text-pink-500 drop-shadow-md mb-4"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Happy Friendship Day 💖
        </motion.h1>
        
        <p className="text-xl md:text-2xl text-gray-700 font-medium mb-12">
          "Because every friendship deserves a little magic."
        </p>

        <div className="flex flex-col items-center">
          <motion.div
            animate={isOpen ? {
              scale: [1, 1.2, 0],
              rotate: [0, -10, 10, -10, 10, 0],
              opacity: [1, 1, 0]
            } : {
              y: [0, -10, 0]
            }}
            transition={{ 
              y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
              scale: { duration: 0.5 },
              rotate: { duration: 0.5 }
            }}
            className="mb-8"
          >
            <Gift size={120} className="text-pink-400 drop-shadow-xl" strokeWidth={1.5} />
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenGift}
            disabled={isOpen}
            className="glass-button px-8 py-4 text-xl font-bold text-pink-600 rounded-full flex items-center gap-2"
          >
            <Gift size={24} />
            {isOpen ? "Opening..." : "Open Surprise"}
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};
