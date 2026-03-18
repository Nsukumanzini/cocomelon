'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Home,
  Info,
  BookOpen,
  Mail,
  LogIn,
  Menu,
  X,
  Images,
  ChevronDown,
} from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [programsOpen, setProgramsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', icon: Home, path: '/' },
    { name: 'About', icon: Info, path: '/about' },
    { name: 'Programs', icon: BookOpen, path: '/programs', hasSubmenu: true },
    { name: 'Gallery', icon: Images, path: '/gallery' },
    { name: 'Contact', icon: Mail, path: '/contact' },
  ];

  const programsSubmenu = [
    { label: '0-1 Year Old', href: '/programs#0-1' },
    { label: '1-2 Years Old', href: '/programs#1-2' },
    { label: '2-4 Years Old', href: '/programs#2-4' },
    { label: 'Grade R', href: '/programs#gradeR' },
    { label: 'Grade 1', href: '/programs#grade1' },
    { label: 'Grade 2', href: '/programs#grade2' },
  ];

  const CrayonUnderline = () => (
    <svg
      className="absolute bottom-0 left-0 w-full h-2"
      viewBox="0 0 100 20"
      preserveAspectRatio="none"
    >
      <path
        d="M 0,10 Q 5,8 10,10 T 20,10 T 30,10 T 40,10 T 50,10 T 60,10 T 70,10 T 80,10 T 90,10 T 100,10"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );

  return (
    <>
      {/* Announcement Bar */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full bg-candy-pink text-white text-center py-2 text-sm font-fredoka font-semibold"
      >
        🎉 Enrollments Open for 2026!
      </motion.div>

      {/* Floating Glass Pill Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="sticky top-4 z-50 mx-auto w-fit mb-4"
      >
        <div className="relative px-8 py-4 rounded-full backdrop-blur-md bg-white/80 shadow-xl border border-white/40">
          <div className="flex items-center justify-between gap-8">
            {/* Logo with Rotation */}
            <Link href="/">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="text-2xl font-fredoka font-bold text-candy-purple cursor-pointer"
              >
                🎨
              </motion.div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex gap-8 items-center">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = link.hasSubmenu ? pathname.startsWith('/programs') : pathname === link.path;
                return (
                  <div
                    key={link.name}
                    className="relative group"
                    onMouseEnter={() => link.hasSubmenu && setProgramsOpen(true)}
                    onMouseLeave={() => link.hasSubmenu && setProgramsOpen(false)}
                  >
                    {link.hasSubmenu ? (
                      <Link href="/programs" className="block">
                        <motion.div
                          onHoverStart={() => setHoveredLink(link.name)}
                          onHoverEnd={() => setHoveredLink(null)}
                          className={`relative flex items-center gap-2 ${isActive ? 'text-candy-pink' : 'text-candy-purple'} font-fredoka font-semibold text-sm hover:text-candy-pink transition-colors duration-300 py-1 cursor-pointer`}
                        >
                          {isActive && (
                            <motion.div
                              layoutId="activeNavPill"
                              className="absolute inset-0 rounded-full bg-candy-pink/10"
                              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            />
                          )}
                          <Icon size={18} />
                          {link.name}
                          <motion.div
                            animate={{ rotate: programsOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <ChevronDown size={16} />
                          </motion.div>
                          {hoveredLink === link.name && <CrayonUnderline />}
                        </motion.div>
                      </Link>
                    ) : (
                      <Link href={link.path}>
                        <motion.div
                          onHoverStart={() => setHoveredLink(link.name)}
                          onHoverEnd={() => setHoveredLink(null)}
                          className={`relative flex items-center gap-2 ${isActive ? 'text-candy-pink' : 'text-candy-purple'} font-fredoka font-semibold text-sm hover:text-candy-pink transition-colors duration-300 py-1 cursor-pointer`}
                        >
                          {isActive && (
                            <motion.div
                              layoutId="activeNavPill"
                              className="absolute inset-0 rounded-full bg-candy-pink/10"
                              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            />
                          )}
                          <Icon size={18} />
                          {link.name}
                          {hoveredLink === link.name && <CrayonUnderline />}
                        </motion.div>
                      </Link>
                    )}

                    {/* Programs Mega Menu */}
                    {link.hasSubmenu && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={
                          programsOpen
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: -10 }
                        }
                        transition={{ duration: 0.3 }}
                        className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg p-3 pointer-events-none group-hover:pointer-events-auto"
                      >
                        {programsSubmenu.map((item) => (
                          <Link key={item.label} href={item.href}>
                            <motion.div
                              whileHover={{ x: 5 }}
                              className="block w-full text-left px-3 py-2 text-sm font-nunito text-candy-purple hover:bg-candy-yellow/20 rounded transition-colors cursor-pointer"
                            >
                              {item.label}
                            </motion.div>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="hidden md:flex">
              <Link href="/enroll">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ boxShadow: [
                    '0 0 0 0 rgba(236, 72, 153, 0.4)',
                    '0 0 0 10px rgba(236, 72, 153, 0)',
                  ]}}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="px-6 py-2 bg-candy-pink text-white font-fredoka font-semibold text-sm rounded-full hover:bg-pink-600 transition-colors cursor-pointer"
                >
                  Enroll Now
                </motion.div>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden flex items-center gap-2 p-2"
            >
              {isOpen ? (
                <X className="text-candy-purple" size={24} />
              ) : (
                <Menu className="text-candy-purple" size={24} />
              )}
            </motion.button>
          </div>

          {/* Mobile Menu */}
          <motion.div
            initial={false}
            animate={isOpen ? { height: 'auto' } : { height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-white/20">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = link.hasSubmenu ? pathname.startsWith('/programs') : pathname === link.path;
                return (
                  <div key={link.name}>
                    {link.hasSubmenu ? (
                      <div className="flex items-center gap-2">
                        <Link href="/programs" onClick={() => { setIsOpen(false); setProgramsOpen(false); }}>
                          <motion.div
                            whileHover={{ x: 5 }}
                            className={`flex items-center gap-2 ${isActive ? 'text-candy-pink' : 'text-candy-purple'} font-fredoka font-semibold py-2 cursor-pointer`}
                          >
                            <Icon size={18} />
                            {link.name}
                          </motion.div>
                        </Link>
                        <motion.button
                          whileHover={{ x: 3 }}
                          className="ml-auto p-2"
                          onClick={() => setProgramsOpen(!programsOpen)}
                        >
                          <motion.div animate={{ rotate: programsOpen ? 180 : 0 }}>
                            <ChevronDown size={16} className={`${isActive ? 'text-candy-pink' : 'text-candy-purple'}`} />
                          </motion.div>
                        </motion.button>
                      </div>
                    ) : (
                      <Link href={link.path} onClick={() => setIsOpen(false)}>
                        <motion.div
                          whileHover={{ x: 5 }}
                          className={`flex items-center gap-2 ${isActive ? 'text-candy-pink' : 'text-candy-purple'} font-fredoka font-semibold w-full py-2 cursor-pointer`}
                        >
                          <Icon size={18} />
                          {link.name}
                        </motion.div>
                      </Link>
                    )}
                    {link.hasSubmenu && programsOpen && (
                      <div className="ml-6 flex flex-col gap-2 mt-2">
                        {programsSubmenu.map((item) => (
                          <Link key={item.label} href={item.href} onClick={() => { setIsOpen(false); setProgramsOpen(false); }}>
                            <div className="text-left text-sm text-candy-purple/70 font-nunito hover:text-candy-pink cursor-pointer">
                              {item.label}
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="mt-2">
                <Link href="/enroll" onClick={() => setIsOpen(false)}>
                  <motion.div
                    whileTap={{ scale: 0.95 }}
                    className="w-full px-4 py-2 bg-candy-pink text-white font-fredoka font-semibold rounded-full hover:bg-pink-600 text-center cursor-pointer"
                  >
                    Enroll Now
                  </motion.div>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.nav>
    </>
  );
}
