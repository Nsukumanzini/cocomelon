'use client';

import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';

const MobileCallButton = () => {
  return (
    <motion.a
      href="tel:0828367285"
      aria-label="Call Cocomelon Dyondzo Academy"
      className="fixed bottom-6 right-6 z-50 md:hidden"
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="flex items-center gap-3">
        <motion.span
          initial={{ width: 0, opacity: 0, x: 8 }}
          animate={{ width: 'auto', opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.15, ease: 'easeOut' }}
          className="overflow-hidden whitespace-nowrap rounded-full bg-white/90 px-3 py-1 text-sm font-fredoka font-semibold text-candy-pink shadow-lg backdrop-blur"
        >
          Call Us
        </motion.span>

        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-candy-pink text-white shadow-xl"
        >
          <Phone className="h-6 w-6" />
        </motion.div>
      </div>
    </motion.a>
  );
};

export default MobileCallButton;
