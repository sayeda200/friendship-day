import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MEMORIES = [
  "One smile can become a lifetime memory.",
  "The best stories begin with friends.",
  "The greatest treasure is genuine friendship.",
  "Remember that one time we couldn't stop laughing?",
  "A good friend knows all your stories. A best friend helped you write them."
];

export const MemoryJarSection = () => {
  const [memory, setMemory] = useState<string | null>(null);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleJarClick = (e: React.MouseEvent) => {
    // Generate a floating heart
    const newHeart = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY
    };
    
    setHearts(prev => [...prev, newHeart]);
    
    // Reveal a random memory
    setMemory(MEMORIES[Math.floor(Math.random() * MEMORIES.length)]);

    // Cleanup heart after animation
    setTimeout(() => {
      setHearts(prev => prev.filter(h => h.id !== newHeart.id));
    }, 1000);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4 py-20">
      <h2 className="text-3xl font-bold text-pink-500 mb-12 text-center">Memory Jar</h2>
      
      <div className="flex flex-col items-center">
        
        {/* Memory Display */}
        <div className="h-24 mb-8 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {memory && (
              <motion.div
                key={memory}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.8 }}
                className="glass-card p-6 text-center max-w-md text-gray-800 font-semibold italic text-lg"
              >
                "{memory}"
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Jar Illustration */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleJarClick}
          className="relative cursor-pointer w-48 h-64 glass-card border-4 border-white/80 rounded-b-3xl rounded-t-lg flex flex-col items-center justify-end p-4 shadow-2xl"
        >
          {/* Jar Lid */}
          <div className="absolute -top-6 w-32 h-8 bg-pink-300 rounded-t-md shadow-md border-b-2 border-pink-400" />
          <div className="absolute -top-8 w-24 h-2 bg-pink-400 rounded-t-sm" />

          {/* Jar Label */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-cream-100 px-4 py-2 rounded-md shadow-sm border border-pink-200 rotate-[-5deg]">
            <span className="font-bold text-pink-500 text-sm">Memories</span>
          </div>

          {/* Contents (Hearts) */}
          <div className="flex flex-wrap-reverse justify-center gap-1 overflow-hidden h-32 opacity-80">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="text-2xl"
              >
                💖
              </motion.div>
            ))}
          </div>
        </motion.div>

        <p className="mt-8 text-gray-500 font-medium">Click the jar to reveal a memory</p>

        {/* Flying Hearts Portal */}
        {hearts.map(heart => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 1, x: heart.x - 20, y: heart.y - 20, scale: 0.5 }}
            animate={{ 
              opacity: 0, 
              y: heart.y - 150, 
              x: heart.x + (Math.random() * 100 - 50),
              scale: 1.5 
            }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="fixed z-50 text-3xl pointer-events-none"
          >
            💖
          </motion.div>
        ))}
      </div>
    </section>
  );
};
