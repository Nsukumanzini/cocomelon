'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Play, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const Hero = () => {
  // Typewriter effect state
  const words = ['Fun', 'Magic', 'Adventure'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Mouse position for tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [15, -15]));
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-15, 15]));

  // Custom cursor bubble
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  // Typewriter effect
  useEffect(() => {
    const currentWord = words[currentWordIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(currentWord.substring(0, displayText.length + 1));
          if (displayText === currentWord) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setDisplayText(currentWord.substring(0, displayText.length - 1));
          if (displayText === '') {
            setIsDeleting(false);
            setCurrentWordIndex((currentWordIndex + 1) % words.length);
          }
        }
      },
      isDeleting ? 50 : 150
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentWordIndex, words]);

  // Mouse move handler for tilt effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);

    // Custom cursor bubble
    if (heroRef.current) {
      const heroRect = heroRef.current.getBoundingClientRect();
      setCursorPosition({
        x: e.clientX - heroRect.left,
        y: e.clientY - heroRect.top,
      });
    }
  };

  return (
    <div
      ref={heroRef}
      className="relative min-h-screen overflow-hidden bg-linear-to-br from-purple-400 via-purple-300 to-teal-300"
      onMouseMove={handleMouseMove}
    >
      {/* Custom Cursor Bubble */}
      <motion.div
        className="pointer-events-none absolute z-50 h-8 w-8 rounded-full bg-candy-yellow/30 blur-xl"
        animate={{
          x: cursorPosition.x - 16,
          y: cursorPosition.y - 16,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
      />

      {/* Floating Decorative Elements */}
      <motion.div
        className="absolute left-[10%] top-[20%] h-32 w-32 rounded-full bg-candy-pink/20 blur-3xl"
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[15%] top-[30%] h-40 w-40 rounded-full bg-candy-yellow/20 blur-3xl"
        animate={{
          y: [0, 40, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[20%] left-[20%] h-36 w-36 rounded-full bg-candy-teal/20 blur-3xl"
        animate={{
          y: [0, -20, 0],
          x: [0, 20, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Main Content */}
      <div className="container relative z-10 mx-auto flex min-h-screen items-center px-6 py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-fredoka text-6xl font-bold leading-tight md:text-7xl lg:text-8xl"
              style={{
                background: 'linear-gradient(135deg, #9333ea 0%, #06b6d4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Welcome to Cocomelon Academy
            </motion.h1>

            {/* Typewriter Subheadline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-nunito text-2xl text-purple-900 md:text-3xl"
            >
              Where Learning is{' '}
              <span className="font-fredoka font-bold text-candy-teal">
                {displayText}
                <span className="animate-pulse">|</span>
              </span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg text-purple-800 font-fredoka font-semibold"
            >
              We Learn, We Play, We Sing and Grow.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col items-start gap-4 sm:flex-row"
            >
              <div className="relative">
                {/* Hand-drawn Arrow */}
                <motion.svg
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.5, duration: 0.5 }}
                  className="absolute -right-20 -top-12 hidden h-16 w-16 rotate-45 text-candy-pink lg:block"
                  viewBox="0 0 100 100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <motion.path
                    d="M 10 50 Q 40 20, 70 50"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                  />
                  <motion.path
                    d="M 70 50 L 60 40 M 70 50 L 60 60"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 2, duration: 0.5 }}
                  />
                </motion.svg>

                <Link href="/enroll">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-full bg-linear-to-r from-candy-purple to-candy-pink px-8 py-4 font-fredoka text-lg font-bold text-white shadow-xl transition-all hover:shadow-2xl cursor-pointer"
                  >
                    Enroll Your Child
                  </motion.div>
                </Link>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 rounded-full border-2 border-purple-600 bg-white/50 px-6 py-4 font-fredoka text-lg font-semibold text-purple-900 backdrop-blur-sm transition-all hover:bg-white/70"
              >
                <Play className="h-5 w-5" fill="currentColor" />
                Watch Video
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Side - Image with 3D Tilt Effect */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative"
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative"
            >
              {/* Main Image Container */}
              <div className="relative rounded-3xl bg-linear-to-br from-white/40 to-white/20 p-4 backdrop-blur-lg">
                <div className="overflow-hidden rounded-2xl bg-white/80 flex items-center justify-center p-8">
                  <Image
                    src="/images/logo/logo.jpg"
                    alt="Cocomelon Dyondzo Academy logo"
                    width={600}
                    height={600}
                    priority
                    className="h-auto w-full object-contain"
                  />
                </div>

                {/* Glass Card - 5 Stars */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                  className="absolute -left-4 top-20 rounded-2xl border border-white/30 bg-white/40 p-4 backdrop-blur-md"
                  style={{ transform: 'translateZ(50px)' }}
                >
                  <div className="flex items-center gap-2">
                    <div className="flex text-candy-yellow">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-2xl">
                          ⭐
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-1 font-fredoka text-sm font-semibold text-purple-900">
                    Rated 5 Stars
                  </p>
                  <p className="text-xs text-purple-700">by 500+ Parents</p>
                </motion.div>

                {/* Glass Card - Certified Teachers */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.4, duration: 0.5 }}
                  className="absolute -right-4 bottom-20 rounded-2xl border border-white/30 bg-white/40 p-4 backdrop-blur-md"
                  style={{ transform: 'translateZ(50px)' }}
                >
                  <div className="text-4xl">👩‍🏫</div>
                  <p className="mt-1 font-fredoka text-sm font-semibold text-purple-900">
                    Certified Teachers
                  </p>
                  <p className="text-xs text-purple-700">Experienced & Caring</p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Down Mouse */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <div className="flex h-8 w-5 items-start justify-center rounded-full border-2 border-purple-600 p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-1 rounded-full bg-purple-600"
            />
          </div>
          <ChevronDown className="h-5 w-5 text-purple-600" />
        </motion.div>
      </motion.div>

      {/* Wavy SVG Divider */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0,64 C360,20 720,20 1080,64 C1440,108 1440,108 1440,108 L1440,120 L0,120 Z"
            fill="white"
          />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
