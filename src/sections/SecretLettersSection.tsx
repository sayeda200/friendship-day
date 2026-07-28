import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LETTER_TEXT = `Dear Friend,

Thank you for being part of my life.

For every laugh,
every silly conversation,
every memory,
every difficult day you stood beside me—

thank you.

I hope life gives you endless happiness,
good health,
success,
and beautiful moments.

Happy Friendship Day.

With lots of love ❤️`;

export const SecretLettersSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [typedText, setTypedText] = useState('');

  const handleOpen = () => {
    setIsOpen(true);
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(LETTER_TEXT.slice(0, i));
      i++;
      if (i > LETTER_TEXT.length) clearInterval(interval);
    }, 40); // typing speed
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4 py-20">
      <h2 className="text-3xl font-bold text-pink-500 mb-12 text-center">A Secret Letter For You</h2>
      
      {!isOpen ? (
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleOpen}
          className="relative w-64 h-48 bg-cream-100 rounded-lg shadow-xl cursor-pointer flex items-center justify-center border border-gray-200"
        >
          {/* Envelope flap */}
          <div className="absolute top-0 left-0 w-0 h-0 border-l-[128px] border-r-[128px] border-t-[96px] border-l-transparent border-r-transparent border-t-pink-200 origin-top" />
          
          {/* Wax Seal */}
          <div className="absolute top-[80px] w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-md">
            <span className="text-white text-xs font-serif font-bold">Seal</span>
          </div>

          <p className="absolute bottom-4 text-gray-500 font-medium font-sans">Tap to open</p>
        </motion.div>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateX: -90 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-lg bg-white p-8 md:p-12 rounded-sm shadow-2xl origin-top"
            style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #e5e7eb 31px, #e5e7eb 32px)', backgroundAttachment: 'local', lineHeight: '32px' }}
          >
            <div className="font-sans text-gray-800 text-lg md:text-xl whitespace-pre-wrap">
              {typedText}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-1 h-5 bg-pink-500 ml-1 translate-y-1"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </section>
  );
};
