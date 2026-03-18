'use client';

import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="flex gap-3">
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            className={`h-6 w-6 rounded-full ${
              index === 0
                ? 'bg-candy-purple'
                : index === 1
                ? 'bg-candy-teal'
                : 'bg-candy-pink'
            }`}
            animate={{
              y: [0, -30, 0],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.15,
            }}
          />
        ))}
      </div>
    </div>
  );
}
