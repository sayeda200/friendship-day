import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface Heart {
  id: number;
  x: number;
  speed: number;
}

export const MiniGameSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number | undefined>(undefined);

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setHearts([]);
  };

  useEffect(() => {
    if (!isPlaying) return;

    let lastSpawn = 0;
    const spawnRate = 800; // ms between spawns

    const gameLoop = (time: number) => {
      if (time - lastSpawn > spawnRate) {
        lastSpawn = time;
        const newHeart = {
          id: Date.now(),
          x: Math.random() * 80 + 10, // 10% to 90% width
          speed: Math.random() * 2 + 1.5, // units per frame
        };
        setHearts(prev => [...prev, newHeart]);
      }

      setHearts(prev => {
        const next = prev.map(h => ({ ...h, id: h.id, y: (h as any).y ? (h as any).y + h.speed : 0 }));
        return next.filter(h => (h as any).y < 120); // Remove if passed bottom (viewport is roughly 100vh, we use %)
      });

      requestRef.current = requestAnimationFrame(gameLoop);
    };

    requestRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying]);

  useEffect(() => {
    if (score >= 20 && isPlaying) {
      setIsPlaying(false);
      fireworks();
    }
  }, [score, isPlaying]);

  const fireworks = () => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FFD6E8', '#E7D7FF']
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FFD6E8', '#E7D7FF']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const catchHeart = (id: number) => {
    if (!isPlaying) return;
    setHearts(prev => prev.filter(h => h.id !== id));
    setScore(s => s + 1);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4 py-20">
      <h2 className="text-3xl font-bold text-pink-500 mb-8 text-center">Heart Catcher</h2>
      
      <div 
        ref={containerRef}
        className="w-full max-w-2xl h-[60vh] glass-card relative overflow-hidden flex flex-col items-center p-6"
      >
        <div className="absolute top-4 right-6 text-2xl font-bold text-pink-600 z-20">
          Score: {score}/20
        </div>

        {!isPlaying && score < 20 && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm z-30">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startGame}
              className="glass-button px-8 py-4 text-xl font-bold text-pink-600 rounded-full"
            >
              Start Game
            </motion.button>
          </div>
        )}

        {!isPlaying && score >= 20 && (
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-white/50 backdrop-blur-md z-30"
          >
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 mb-6">
              Friendship Champion
            </h3>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startGame}
              className="glass-button px-6 py-2 text-lg font-bold text-pink-600 rounded-full"
            >
              Play Again
            </motion.button>
          </motion.div>
        )}

        <AnimatePresence>
          {hearts.map(heart => (
            <motion.div
              key={heart.id}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.5 }}
              onClick={() => catchHeart(heart.id)}
              onMouseEnter={() => catchHeart(heart.id)} // Desktop easy mode
              onTouchStart={() => catchHeart(heart.id)} // Mobile easy mode
              className="absolute text-4xl cursor-pointer select-none"
              style={{ 
                left: `${heart.x}%`, 
                top: `${(heart as any).y}%` 
              }}
            >
              💖
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};
