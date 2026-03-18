'use client';

import { motion, useScroll } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-linear-to-r from-candy-purple via-candy-teal to-candy-pink"
      style={{ scaleX: scrollYProgress }}
    />
  );
};

export default ScrollProgress;
