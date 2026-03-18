'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Bus,
  Shield,
  Star,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import Hero from '@/components/Hero';

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Parent of Emma, 4 years',
      text: 'The best decision we ever made! Emma looks forward to school every single day. The teachers are amazing and truly care about each child.',
      avatar: '👩',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Parent of Lucas, 3 years',
      text: 'Outstanding facility with incredible programs. Lucas has grown so much in confidence and loves the music and art activities!',
      avatar: '👨',
      rating: 5,
    },
    {
      name: 'Priya Patel',
      role: 'Parent of Aisha, 5 years',
      text: 'The nurturing environment and play-based learning approach is exactly what we wanted. Highly recommend!',
      avatar: '👩',
      rating: 5,
    },
  ];

  const programs = [
    {
      title: 'Baby Blossoms',
      ageRange: '0-2 Years',
      description: 'Gentle care and sensory exploration for our tiniest learners.',
      color: 'from-pink-400 to-purple-400',
      emoji: '👶',
    },
    {
      title: 'Toddler Explorers',
      ageRange: '2-4 Years',
      description: 'Playful learning through discovery, creativity, and social interaction.',
      color: 'from-teal-400 to-cyan-400',
      emoji: '🧒',
    },
    {
      title: 'Grade R Ready',
      ageRange: '4-6 Years',
      description: 'Building confidence and skills for a smooth transition to school.',
      color: 'from-yellow-400 to-orange-400',
      emoji: '🎓',
    },
  ];

  return (
    <main>
      {/* 1. Hero Section */}
      <Hero />
      {/* 2. Meet the Family Teaser (About) */}
      <section className="relative bg-linear-to-b from-white to-purple-50 py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Image Side */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
                  <div className="overflow-hidden rounded-3xl shadow-2xl p-2">
                <Image
                  src="/images/founders/principal.jpg"
                  alt="Palesa Prodance, Principal at Cocomelon Dyondzo Academy"
                  width={800}
                  height={600}
                  className="h-96 w-full object-cover object-top rounded-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-full bg-candy-yellow p-8 shadow-xl">
                <span className="text-6xl">👩‍🏫</span>
              </div>
            </motion.div>

            {/* Text Side */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="font-fredoka text-4xl md:text-5xl font-bold text-candy-purple">
                Meet Our Principal
              </h2>
              <p className="font-patrick-hand text-lg md:text-2xl text-gray-700">
                &ldquo;Every child is a unique treasure with limitless potential.&rdquo;
              </p>
              <p className="text-lg leading-relaxed text-gray-600">
                Palesa Prodance started her journey as a Sunday School leader, where she discovered
                her calling to nurture young minds. In 2022, she and her husband Banga Edward founded
                Cocomelon Dyondzo Academy with a clear mission: to ensure the children of our village
                receive the world-class education they deserve.
              </p>
              <p className="text-lg leading-relaxed text-gray-600">
                What began with just 5 students has grown into a thriving community of 30+ happy learners.
                Our academy is built on love, safety, and the belief that learning should be joyful.
                Come meet our family!
              </p>
              <Link href="/about">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-candy-purple to-candy-pink px-8 py-4 font-fredoka text-lg font-bold text-white shadow-xl transition-all hover:shadow-2xl cursor-pointer"
                >
                  Read Our Story
                  <ArrowRight className="h-5 w-5" />
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Testimonials Carousel */}
      <section className="relative bg-linear-to-br from-purple-100 to-teal-50 py-20">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center font-fredoka text-4xl md:text-5xl font-bold text-candy-purple"
          >
            What Parents Say
          </motion.h2>

          <div className="relative mx-auto max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl border border-white/30 bg-white/40 p-8 backdrop-blur-lg md:p-12"
              >
                <div className="mb-4 flex gap-1">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-6 w-6 fill-candy-yellow text-candy-yellow"
                    />
                  ))}
                </div>
                <p className="mb-6 text-lg md:text-xl italic text-gray-700">
                  &ldquo;{testimonials[currentTestimonial].text}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-candy-purple to-candy-teal text-4xl">
                    {testimonials[currentTestimonial].avatar}
                  </div>
                  <div>
                    <p className="font-fredoka text-lg font-bold text-gray-900">
                      {testimonials[currentTestimonial].name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {testimonials[currentTestimonial].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="mt-8 flex justify-center gap-4">
              <button
                onClick={() =>
                  setCurrentTestimonial(
                    (prev) => (prev - 1 + testimonials.length) % testimonials.length
                  )
                }
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg transition-all hover:scale-110 hover:shadow-xl"
              >
                <ChevronLeft className="h-6 w-6 text-candy-purple" />
              </button>
              <button
                onClick={() =>
                  setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
                }
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg transition-all hover:scale-110 hover:shadow-xl"
              >
                <ChevronRight className="h-6 w-6 text-candy-purple" />
              </button>
            </div>

            {/* Dots Indicator */}
            <div className="mt-6 flex justify-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`h-3 w-3 rounded-full transition-all ${
                    index === currentTestimonial
                      ? 'w-8 bg-candy-purple'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us - Bento Grid */}
      <section className="relative bg-linear-to-b from-purple-50 to-white py-20">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center font-fredoka text-5xl font-bold text-candy-purple"
          >
            Why Parents Choose Us
          </motion.h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <BentoCard
              icon={<Camera className="h-12 w-12" />}
              title="24/7 CCTV"
              description="Live streaming access for parents to check in anytime, anywhere."
              color="from-purple-500 to-pink-500"
            />
            <BentoCard
              icon={<Bus className="h-12 w-12" />}
              title="Safe Transport"
              description="GPS-tracked buses with trained drivers for door-to-door service."
              color="from-teal-500 to-cyan-500"
            />
            <BentoCard
              icon={<Shield className="h-12 w-12" />}
              title="Safe & Secure"
              description="Certified staff, secure premises, and emergency protocols in place."
              color="from-green-500 to-teal-500"
            />
          </div>
        </div>
      </section>

      {/* 5. Our Programs Teaser */}
      <section className="relative bg-white py-20">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 text-center font-fredoka text-5xl font-bold text-candy-purple"
          >
            Our Programs
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-12 text-center text-lg text-gray-600"
          >
            Age-appropriate learning for every stage of early childhood
          </motion.p>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="overflow-hidden rounded-3xl bg-white p-8 shadow-xl"
              >
                <div
                  className={`mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-br ${program.color} text-5xl shadow-lg`}
                >
                  {program.emoji}
                </div>
                <h3 className="mb-2 font-fredoka text-2xl font-bold text-gray-900">
                  {program.title}
                </h3>
                <p className="mb-1 font-fredoka text-sm font-semibold text-candy-teal">
                  {program.ageRange}
                </p>
                <p className="mb-6 text-gray-600">{program.description}</p>
                <Link href="/programs">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center gap-2 rounded-full bg-candy-purple px-6 py-3 font-fredoka text-sm font-bold text-white transition-all hover:shadow-lg cursor-pointer"
                  >
                    View Curriculum
                    <ArrowRight className="h-4 w-4" />
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Final CTA Strip */}
      <section className="relative bg-candy-teal py-20">
        {/* Top Wavy Divider */}
        <div className="absolute left-0 top-0 w-full">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0,64 C360,20 720,20 1080,64 C1440,108 1440,108 1440,108 L1440,0 L0,0 Z"
              fill="white"
            />
          </svg>
        </div>

        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6 font-fredoka text-5xl font-bold text-white"
          >
            Ready to Join Our Family?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mb-8 text-xl text-white/90"
          >
            Start your child&apos;s journey with us today. Enrollments for 2026 are now open!
          </motion.p>

          <Link href="/enroll">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 rounded-full bg-white px-10 py-5 font-fredoka text-xl font-bold text-candy-teal shadow-2xl transition-all hover:shadow-candy-purple/50 cursor-pointer"
            >
              Start Your Application
              <ArrowRight className="h-6 w-6" />
            </motion.div>
          </Link>
        </div>

        {/* Bottom Wavy Divider */}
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
      </section>
    </main>
  );
}

// Bento Card Component
const BentoCard = ({
  icon,
  title,
  description,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-lg"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Glowing Border Effect */}
      <div
        className={`absolute inset-0 rounded-3xl bg-linear-to-br ${color} opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-30`}
      />

      {/* Content */}
      <div className="relative z-10">
        <div className={`mb-4 inline-block rounded-2xl bg-linear-to-br ${color} p-4 text-white`}>
          {icon}
        </div>
        <h3 className="mb-3 font-fredoka text-2xl font-bold text-gray-900">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </motion.div>
  );
};
