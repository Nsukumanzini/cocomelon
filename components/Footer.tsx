'use client';

import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  Facebook,
  Instagram,
  Heart,
  Sun,
  Rocket,
  Sunrise,
} from 'lucide-react';
import { useState } from 'react';

// SVG Wave Component (static, declared outside render)
const WaveSeparator = () => (
  <svg
    className="w-full h-24 text-candy-purple"
    viewBox="0 0 1440 120"
    preserveAspectRatio="none"
  >
    <path
      d="M0,64L120,74.7C240,85,480,107,720,101.3C960,96,1200,64,1320,48L1440,32L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z"
      fill="currentColor"
    />
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialIcons = [
    { icon: Facebook, label: 'Facebook', color: 'hover:text-blue-600' },
    { icon: Instagram, label: 'Instagram', color: 'hover:text-pink-600' },
    { icon: Heart, label: 'TikTok', color: 'hover:text-candy-pink' },
  ];

  // Deterministic, pure delay derived from label
  const labelDelay = (s: string) => {
    let h = 0;
    for (let i = 0; i < s.length; i++) {
      h = (h * 31 + s.charCodeAt(i)) >>> 0;
    }
    return (h % 50) / 100; // 0.00 - 0.49s
  };


  return (
    <footer className="relative">
      {/* Wave Separator */}
      <WaveSeparator />

      {/* Main Footer */}
      <div className="bg-candy-purple text-white">
        {/* Mascot - Peeking Sun */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -top-16 right-12 opacity-30 pointer-events-none"
        >
          <Sun size={120} className="text-candy-yellow" />
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Column 1: Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-fredoka font-bold text-2xl mb-4">Get in Touch</h3>
              <div className="space-y-4">
                <a
                  href="tel:+27828367285"
                  className="flex items-center gap-3 text-lg font-nunito hover:text-candy-yellow transition-colors"
                >
                  <motion.div whileHover={{ scale: 1.2 }}>
                    <Phone size={28} />
                  </motion.div>
                  082 836 7285
                </a>
                <a
                  href="tel:+27622055170"
                  className="flex items-center gap-3 text-lg font-nunito hover:text-candy-yellow transition-colors"
                >
                  <motion.div whileHover={{ scale: 1.2 }}>
                    <Phone size={28} />
                  </motion.div>
                  062 205 5170
                </a>
                <a
                  href="mailto:hello@cocomelon.academy"
                  className="flex items-center gap-3 text-lg font-nunito hover:text-candy-yellow transition-colors"
                >
                  <motion.div whileHover={{ scale: 1.2 }}>
                    <Mail size={28} />
                  </motion.div>
                  hello@cocomelon.academy
                </a>
                <div className="flex items-start gap-3 text-sm font-nunito text-white/90">
                  <motion.div whileHover={{ scale: 1.2 }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  </motion.div>
                  <span>Next to SASSA, Eglington, Hluvukani, 1363, South Africa</span>
                </div>
                <div className="flex items-center gap-3 text-lg font-nunito text-white/90">
                  <motion.div whileHover={{ scale: 1.2 }}>
                    <Sunrise size={28} />
                  </motion.div>
                  Mon-Fri: 06:00 AM - 16:00 PM
                </div>
              </div>
            </motion.div>

            {/* Column 2: Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="font-fredoka font-bold text-xl mb-4">Quick Links</h3>
              <nav className="space-y-2 font-nunito">
                {[
                  { name: 'Home', href: '/' },
                  { name: 'About', href: '/about' },
                  { name: 'Programs', href: '/programs' },
                  { name: 'Gallery', href: '/gallery' },
                  { name: 'Contact', href: '/contact' },
                ].map((link) => (
                  <motion.a
                    key={link.name}
                    whileHover={{ x: 5 }}
                    href={link.href}
                    className="block text-white/90 hover:text-candy-yellow transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </nav>
            </motion.div>

            {/* Column 3: Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col justify-center"
            >
              <h3 className="font-fredoka font-bold text-xl mb-4">Newsletter</h3>
              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/20">
                <input
                  type="email"
                  placeholder="Your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent text-white placeholder-white/60 font-nunito outline-none mb-2"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-candy-pink text-white font-fredoka font-semibold py-2 rounded-lg hover:bg-pink-600 transition-colors"
                >
                  Subscribe
                </motion.button>
              </div>
            </motion.div>

            {/* Column 4: Map Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="font-fredoka font-bold text-xl mb-4">Location</h3>
              <a
                href="https://maps.google.com/?q=Hluvukani,Mpumalanga,South+Africa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full h-40 bg-white/10 rounded-2xl border-2 border-white/20 items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">📍</div>
                  <p className="font-nunito text-sm text-white/80">
                    Hluvukani, Mpumalanga
                  </p>
                  <p className="font-nunito text-xs text-white/60 mt-1">
                    Click to view map
                  </p>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/20 py-8">
            {/* Socials */}
            <div className="flex justify-center gap-6 mb-6">
              {socialIcons.map(({ icon: Icon, label, color }) => (
                <motion.button
                  key={label}
                  whileHover={{ y: -5 }}
                  animate={{ y: [0, -3, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: labelDelay(label),
                  }}
                  className={`text-white text-2xl transition-colors ${color}`}
                  aria-label={label}
                >
                  <Icon size={32} />
                </motion.button>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-center font-patrick-hand text-white/80 text-sm">
              <p>© 2026 Cocomelon Dyondzo Academy. All rights reserved.</p>
              <p className="mt-2">Crafted with 💜 for happy learners</p>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 bg-candy-pink text-white p-4 rounded-full shadow-lg hover:bg-pink-600 transition-colors z-40"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Rocket size={24} />
      </motion.button>
    </footer>
  );
}
