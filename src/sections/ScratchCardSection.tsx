import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const MESSAGES = [
  "You are officially promoted to Best Friend Forever 💖",
  "Thank you for making ordinary days unforgettable.",
  "Friendship Level: Legendary ⭐",
  "You make life brighter.",
  "No refunds. You're stuck with me forever 😂"
];

export const ScratchCardSection = () => {
  const [message, setMessage] = useState('');
  const [isScratched, setIsScratched] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    setMessage(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);
    initCanvas();
  }, []);

  const initCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fill with a nice gradient and text
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#FFD6E8');
    gradient.addColorStop(1, '#E7D7FF');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = '24px Nunito, sans-serif';
    ctx.fillStyle = '#6B7280';
    ctx.textAlign = 'center';
    ctx.fillText('✨ Scratch Here ✨', canvas.width / 2, canvas.height / 2);
  };

  const scratch = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, 2 * Math.PI);
    ctx.fill();

    checkScratched();
  };

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }
    
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    const { x, y } = getCoordinates(e);
    scratch(x, y);
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const { x, y } = getCoordinates(e);
    scratch(x, y);
  };

  const handleEnd = () => {
    setIsDrawing(false);
  };

  const checkScratched = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentPixels = 0;

    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) {
        transparentPixels++;
      }
    }

    const totalPixels = pixels.length / 4;
    if (transparentPixels / totalPixels > 0.4 && !isScratched) { // 40% cleared
      setIsScratched(true);
      // Auto clear the rest
      canvas.style.transition = 'opacity 0.5s';
      canvas.style.opacity = '0';
      setTimeout(() => {
        canvas.style.display = 'none';
      }, 500);
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-8 md:p-12 max-w-lg w-full flex flex-col items-center relative overflow-hidden"
      >
        <h2 className="text-3xl font-bold text-pink-500 mb-8 text-center">Unlock Our Friendship</h2>
        
        <div className="relative w-full h-48 rounded-xl overflow-hidden bg-white shadow-inner flex items-center justify-center p-6 text-center">
          {/* Underlying Message */}
          <div className="flex flex-col items-center justify-center gap-2">
            <span className="text-4xl">🎉</span>
            <p className="text-lg font-semibold text-gray-700 italic">"{message}"</p>
          </div>

          {/* Scratchable Canvas Overlay */}
          <canvas
            ref={canvasRef}
            width={400}
            height={192} // h-48
            className="absolute inset-0 w-full h-full cursor-pointer touch-none"
            onMouseDown={handleStart}
            onMouseMove={handleMove}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            onTouchStart={handleStart}
            onTouchMove={handleMove}
            onTouchEnd={handleEnd}
          />
        </div>
        
        {isScratched && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 text-pink-400 font-bold"
          >
            Yay! 💖
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};
