import { motion } from 'framer-motion';

const PHOTOS = [
  { id: 1, icon: '🐻', caption: 'That one crazy day', rotate: -5 },
  { id: 2, icon: '🌸', caption: 'Spring adventures', rotate: 3 },
  { id: 3, icon: '🌈', caption: 'After the storm', rotate: -2 },
  { id: 4, icon: '🎀', caption: 'Matching outfits', rotate: 6 },
  { id: 5, icon: '💖', caption: 'Forever & Always', rotate: -4 },
];

export const PhotoFrameSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4 py-20 overflow-hidden">
      <h2 className="text-3xl font-bold text-pink-500 mb-16 text-center">Our Scrapbook</h2>
      
      <div className="flex flex-wrap justify-center gap-8 max-w-5xl">
        {PHOTOS.map((photo, i) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: "spring" }}
            whileHover={{ scale: 1.1, zIndex: 10, rotate: 0 }}
            className="bg-white p-4 pb-12 shadow-xl border border-gray-100 rounded-sm cursor-pointer"
            style={{ 
              rotate: photo.rotate,
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)'
            }}
          >
            <div className="w-48 h-48 bg-gray-50 flex items-center justify-center border border-gray-200 overflow-hidden">
              <span className="text-7xl opacity-80">{photo.icon}</span>
            </div>
            <div className="absolute bottom-4 left-0 w-full text-center">
              <span className="font-serif italic text-gray-700 text-lg">
                {photo.caption}
              </span>
            </div>
            {/* Scrapbook Tape */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/40 backdrop-blur-md rotate-[-5deg] shadow-sm border border-white/50" style={{ mixBlendMode: 'overlay' }} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};
