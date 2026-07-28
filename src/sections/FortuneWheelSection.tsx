import { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

const REWARDS = [
  "🍕 Free Treat",
  "🍫 Chocolate Time",
  "🤗 Free Hug",
  "😂 Unlimited Laughs",
  "🎬 Movie Night",
  "☕ Coffee Together",
  "🎁 Secret Gift",
  "💌 Big Thank You"
];

export const FortuneWheelSection = () => {
  const [spinning, setSpinning] = useState(false);
  const [reward, setReward] = useState<string | null>(null);
  const controls = useAnimation();

  const handleSpin = async () => {
    if (spinning) return;
    setSpinning(true);
    setReward(null);

    const spins = Math.floor(Math.random() * 5) + 5; // 5 to 10 full spins
    const randomIndex = Math.floor(Math.random() * REWARDS.length);
    const degreePerSlice = 360 / REWARDS.length;
    // Calculate the target rotation. We want the center of the slice to land at the top (which is 0 degrees conceptually, but visually we might have a pointer)
    // Let's assume the pointer is at the top (0 degrees).
    // The slice starts at index * degreePerSlice. To get it to the top, we need to rotate backwards by that amount.
    const targetRotation = spins * 360 - (randomIndex * degreePerSlice);

    await controls.start({
      rotate: targetRotation,
      transition: { duration: 5, ease: "circOut" }
    });

    setReward(REWARDS[randomIndex]);
    setSpinning(false);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass-card p-8 md:p-12 max-w-lg w-full flex flex-col items-center"
      >
        <h2 className="text-3xl font-bold text-pink-500 mb-8 text-center">Friendship Wheel</h2>
        
        <div className="relative mb-8">
          {/* Pointer */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 text-4xl drop-shadow-md">
            👇
          </div>

          {/* Wheel */}
          <motion.div
            className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-white shadow-xl relative overflow-hidden bg-white"
            animate={controls}
          >
            {REWARDS.map(() => {
              // For clip-path to create slices, CSS conic-gradient is much easier
              return null;
            })}
            
            {/* Fallback to conic gradient for the wheel slices if we don't use SVG */}
            <div 
              className="absolute inset-0 rounded-full"
              style={{
                background: `conic-gradient(
                  #FFD6E8 0deg 45deg,
                  #E7D7FF 45deg 90deg,
                  #FFF8F1 90deg 135deg,
                  #DFF6FF 135deg 180deg,
                  #DDF7E5 180deg 225deg,
                  #FFD6E8 225deg 270deg,
                  #E7D7FF 270deg 315deg,
                  #FFF8F1 315deg 360deg
                )`
              }}
            />

            {/* Labels - placing them around the circle */}
            {REWARDS.map((item, index) => {
              const rotation = index * (360 / REWARDS.length) + (360 / REWARDS.length) / 2;
              return (
                <div
                  key={index}
                  className="absolute inset-0 flex items-start justify-center origin-center"
                  style={{ transform: `rotate(${rotation}deg)` }}
                >
                  <span className="text-xs md:text-sm font-bold text-gray-700 mt-4 px-2 text-center" style={{ width: '80px' }}>
                    {item}
                  </span>
                </div>
              );
            })}
            
            {/* Center dot */}
            <div className="absolute inset-0 m-auto w-8 h-8 bg-white rounded-full shadow-md z-10" />
          </motion.div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSpin}
          disabled={spinning}
          className="glass-button px-8 py-3 text-lg font-bold text-pink-600 rounded-full mb-6"
        >
          {spinning ? "Spinning..." : "Spin the Wheel"}
        </motion.button>

        {reward && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xl font-bold text-center text-gray-800"
          >
            You won: <span className="text-pink-500 block text-2xl mt-2">{reward} 🎉</span>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};
