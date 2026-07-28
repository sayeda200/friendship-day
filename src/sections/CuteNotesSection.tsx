import { useState } from 'react';
import { motion } from 'framer-motion';

const NOTES = [
  "You always know how to make me laugh.",
  "Thank you for existing.",
  "I appreciate every memory.",
  "Life is better with friends.",
  "You're awesome."
];

export const CuteNotesSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4 py-20">
      <h2 className="text-3xl font-bold text-pink-500 mb-12 text-center">Reasons Why You're the Best</h2>
      
      <div className="flex flex-wrap justify-center gap-6 max-w-4xl">
        {NOTES.map((note, i) => (
          <NoteCard key={i} note={note} index={i} />
        ))}
      </div>
    </section>
  );
};

const NoteCard = ({ note, index }: { note: string; index: number }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  // Randomize rotation for a messy, cute look
  const rotation = (index % 2 === 0 ? 1 : -1) * (Math.random() * 6 + 2);
  const colors = ['bg-pink-200', 'bg-yellow-200', 'bg-blue-200', 'bg-green-200', 'bg-purple-200'];
  const color = colors[index % colors.length];

  return (
    <motion.div
      className="w-48 h-48 perspective-1000 cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onClick={() => setIsFlipped(!isFlipped)}
      whileHover={{ scale: 1.05 }}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
      >
        {/* Front */}
        <div 
          className={`absolute inset-0 backface-hidden ${color} shadow-lg rounded-sm p-4 flex flex-col items-center justify-center`}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <div className="w-full h-4 bg-black/5 mb-4 rounded-full" />
          <span className="text-gray-800 font-bold text-center">Click to flip</span>
        </div>

        {/* Back */}
        <div 
          className={`absolute inset-0 backface-hidden ${color} shadow-lg rounded-sm p-4 flex items-center justify-center`}
          style={{ transform: `rotateY(180deg) rotate(${rotation}deg)` }}
        >
          <p className="text-gray-800 text-center font-medium font-sans">
            "{note}"
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
