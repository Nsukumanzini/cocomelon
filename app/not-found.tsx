'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, Frown } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-purple-100 via-pink-50 to-teal-100 px-6">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
          className="mb-8"
        >
          {/* Cute SVG Illustration */}
          <svg
            width="300"
            height="300"
            viewBox="0 0 300 300"
            fill="none"
            className="mx-auto"
          >
            {/* Broken Toy Car */}
            <motion.g
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {/* Car Body - Left Part */}
              <rect x="40" y="160" width="80" height="60" rx="15" fill="#9333ea" />
              <rect x="50" y="140" width="50" height="30" rx="10" fill="#9333ea" />
              {/* Wheel */}
              <circle cx="60" cy="230" r="20" fill="#374151" />
              <circle cx="60" cy="230" r="10" fill="#6b7280" />
            </motion.g>

            <motion.g
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {/* Car Body - Right Part */}
              <rect x="180" y="160" width="80" height="60" rx="15" fill="#06b6d4" />
              <rect x="200" y="140" width="50" height="30" rx="10" fill="#06b6d4" />
              {/* Wheel */}
              <circle cx="240" cy="230" r="20" fill="#374151" />
              <circle cx="240" cy="230" r="10" fill="#6b7280" />
            </motion.g>

            {/* Broken lines in middle */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <path
                d="M 130 170 L 140 180 M 140 170 L 130 180"
                stroke="#ec4899"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M 160 170 L 170 180 M 170 170 L 160 180"
                stroke="#ec4899"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Sad Face */}
            <motion.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring' }}
            >
              <circle cx="150" cy="80" r="50" fill="#fbbf24" />
              {/* Eyes */}
              <circle cx="135" cy="75" r="5" fill="#374151" />
              <circle cx="165" cy="75" r="5" fill="#374151" />
              {/* Sad mouth */}
              <path
                d="M 130 95 Q 150 85, 170 95"
                stroke="#374151"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              {/* Tear */}
              <motion.ellipse
                cx="170"
                cy="85"
                rx="3"
                ry="8"
                fill="#06b6d4"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.g>
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h1 className="mb-4 font-fredoka text-6xl font-bold text-candy-purple md:text-8xl">
            404
          </h1>
          <h2 className="mb-4 font-fredoka text-3xl font-bold text-gray-800 md:text-4xl">
            Oops! You Got Lost in the Playground
          </h2>
          <p className="mb-8 text-xl text-gray-600">
            Don&apos;t worry, even the best explorers take wrong turns sometimes!
          </p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-candy-purple to-candy-pink px-8 py-4 font-fredoka text-lg font-bold text-white shadow-xl transition-all hover:shadow-2xl"
            >
              <Home className="h-6 w-6" />
              Return to Safety
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
