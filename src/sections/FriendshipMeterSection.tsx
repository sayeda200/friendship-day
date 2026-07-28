import { useState } from 'react';
import { motion } from 'framer-motion';

const RESULTS = [
  "98% Loyal 🐶",
  "100% Crazy 🤪",
  "95% Food Partner 🍕",
  "101% Trouble Maker 😈",
  "∞ Best Friend 💖"
];

export const FriendshipMeterSection = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const handleAnalyze = () => {
    if (analyzing) return;
    setAnalyzing(true);
    setResult(null);
    setProgress(0);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 10;
      if (currentProgress >= 100) {
        clearInterval(interval);
        setProgress(100);
        setResult(RESULTS[Math.floor(Math.random() * RESULTS.length)]);
        setAnalyzing(false);
      } else {
        setProgress(currentProgress);
      }
    }, 200);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass-card p-8 md:p-12 max-w-lg w-full flex flex-col items-center"
      >
        <h2 className="text-3xl font-bold text-pink-500 mb-8 text-center">Friendship Detector</h2>
        
        <div className="w-full bg-gray-200 rounded-full h-6 mb-8 overflow-hidden shadow-inner relative">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-300 via-purple-300 to-pink-500"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear", duration: 0.2 }}
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAnalyze}
          disabled={analyzing}
          className="glass-button px-8 py-3 text-lg font-bold text-pink-600 rounded-full mb-6"
        >
          {analyzing ? "Scanning..." : "Press Analyze"}
        </motion.button>

        {result && !analyzing && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="text-center"
          >
            <p className="text-gray-600 mb-2">Result:</p>
            <h3 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              {result}
            </h3>
            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 text-3xl"
            >
              🎉
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};
