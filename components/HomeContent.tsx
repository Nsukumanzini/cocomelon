'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Bus,
  UtensilsCrossed,
  Music,
  Palette,
  Heart,
  Shield,
  Star,
  Download,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
} from 'lucide-react';

// Animated Counter Hook
const useCounter = (end: number, duration: number = 2) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(countRef, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, duration]);

  return { count, countRef };
};

const HomeContent = () => {
  // Testimonial Carousel State
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  // FAQ State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  
  // Download Progress State
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);

  // Scroll Timeline
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start center', 'end center'],
  });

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

  const faqs = [
    {
      question: 'What ages do you accept?',
      answer: 'We accept children from 2 to 6 years old, with age-appropriate programs for each developmental stage.',
    },
    {
      question: 'What are your operating hours?',
      answer: 'We are open Monday to Friday from 7:00 AM to 6:00 PM, with flexible drop-off and pick-up times.',
    },
    {
      question: 'Do you provide meals?',
      answer: 'Yes! We provide nutritious breakfast, lunch, and snacks prepared by our in-house chef with fresh, organic ingredients.',
    },
    {
      question: 'What is your teacher-to-student ratio?',
      answer: 'We maintain a 1:6 ratio for younger children and 1:8 for older children, ensuring personalized attention.',
    },
    {
      question: 'Is there a trial period?',
      answer: 'Yes, we offer a 2-week trial period so your child can experience our program before making a commitment.',
    },
  ];

  const daySchedule = [
    { time: '08:00', activity: 'Arrival & Free Play', icon: '🌅' },
    { time: '09:00', activity: 'Circle Time & Stories', icon: '📚' },
    { time: '10:00', activity: 'Snack Time', icon: '🍎' },
    { time: '10:30', activity: 'Outdoor Play', icon: '⚽' },
    { time: '11:30', activity: 'Learning Activities', icon: '🎨' },
    { time: '12:30', activity: 'Lunch', icon: '🍽️' },
    { time: '13:30', activity: 'Quiet Time', icon: '😴' },
    { time: '14:30', activity: 'Music & Movement', icon: '🎵' },
    { time: '15:30', activity: 'Creative Play', icon: '🧩' },
    { time: '16:00', activity: 'Pick-up & Goodbye', icon: '👋' },
  ];

  // Testimonial auto-scroll
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Download simulation
  const handleDownload = () => {
    setIsDownloading(true);
    setDownloadProgress(0);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDownloading(false);
            setDownloadProgress(0);
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div className="relative">
      {/* Infinite Marquee */}
      <div className="relative overflow-hidden bg-linear-to-r from-candy-purple to-candy-teal py-4">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap"
        >
          {[...Array(2)].map((_, setIndex) => (
            <div key={setIndex} className="flex items-center">
              {[
                'Safe Environment',
                'Certified Teachers',
                'Healthy Meals',
                'Music & Art',
                'Outdoor Play',
                'Small Class Sizes',
                'CCTV Security',
                'Transport Available',
              ].map((tag, i) => (
                <div key={i} className="flex items-center px-8">
                  <span className="font-fredoka text-xl font-bold text-white">
                    {tag}
                  </span>
                  <span className="mx-4 text-2xl text-white/60">•</span>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* About Section with Blob Mask */}
      <section className="relative bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-fredoka text-5xl font-bold text-candy-purple"
              >
                Where Little Minds Blossom
              </motion.h2>
              <p className="text-lg text-gray-700">
                At Cocomelon Dyondzo Academy, we believe every child is unique and
                deserves a nurturing environment where they can explore, discover, and
                grow at their own pace. Our play-based curriculum combines fun with
                learning to create magical moments every day.
              </p>
              <p className="text-lg text-gray-700">
                With certified teachers, modern facilities, and a warm community, we&apos;re
                more than just a preschool—we&apos;re a second home for your child.
              </p>

              {/* Animated Counters */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <StatCounter end={15} suffix="+" label="Years Experience" />
                <StatCounter end={800} suffix="+" label="Happy Graduates" />
                <StatCounter end={50} suffix="+" label="Staff Members" />
              </div>
            </motion.div>

            {/* Blob Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div
                className="overflow-hidden bg-linear-to-br from-candy-purple/20 to-candy-teal/20"
                style={{
                  clipPath:
                    'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
                  borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&h=800&fit=crop"
                  alt="Children learning"
                  className="h-125 w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <BentoCard
              icon={<Camera className="h-12 w-12" />}
              title="24/7 CCTV"
              description="Live streaming access for parents to check in anytime, anywhere. Your child's safety is our priority."
              color="from-purple-500 to-pink-500"
            />
            <BentoCard
              icon={<Bus className="h-12 w-12" />}
              title="Safe Transport"
              description="GPS-tracked buses with trained drivers and attendants. Door-to-door service for your peace of mind."
              color="from-teal-500 to-cyan-500"
            />
            <BentoCard
              icon={<UtensilsCrossed className="h-12 w-12" />}
              title="Healthy Nutrition"
              description="Chef-prepared organic meals tailored to dietary needs. We fuel growing minds and bodies."
              color="from-yellow-500 to-orange-500"
            />
            <BentoCard
              icon={<Music className="h-12 w-12" />}
              title="Music Program"
              description="Weekly music classes with instruments and singing. Nurture your child's creative expression."
              color="from-pink-500 to-purple-500"
            />
            <BentoCard
              icon={<Palette className="h-12 w-12" />}
              title="Art Studio"
              description="Dedicated art space with professional supplies. Let imagination run wild with colors and textures."
              color="from-cyan-500 to-blue-500"
            />
            <BentoCard
              icon={<Shield className="h-12 w-12" />}
              title="Safe & Secure"
              description="Certified staff, secure premises, and emergency protocols. Every detail matters in our care."
              color="from-green-500 to-teal-500"
            />
          </div>
        </div>
      </section>

      {/* Day in the Life Timeline */}
      <section ref={timelineRef} className="relative bg-white py-20">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center font-fredoka text-5xl font-bold text-candy-purple"
          >
            A Day in the Life
          </motion.h2>

          <div className="relative mx-auto max-w-4xl">
            {/* Center Line */}
            <div className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 bg-gray-200">
              <motion.div
                className="h-full w-full bg-linear-to-b from-candy-purple to-candy-teal"
                style={{ scaleY: scrollYProgress }}
                initial={{ scaleY: 0 }}
              />
            </div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {daySchedule.map((item, index) => (
                <TimelineItem
                  key={index}
                  time={item.time}
                  activity={item.activity}
                  icon={item.icon}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Carousel */}
      <section className="relative bg-linear-to-br from-purple-100 to-teal-50 py-20">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center font-fredoka text-5xl font-bold text-candy-purple"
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
                <p className="mb-6 text-xl italic text-gray-700">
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

      {/* FAQ Accordion */}
      <section className="relative bg-white py-20">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center font-fredoka text-5xl font-bold text-candy-purple"
          >
            Frequently Asked Questions
          </motion.h2>

          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-gray-50"
                >
                  <span className="font-fredoka text-lg font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openFaqIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="h-6 w-6 text-candy-purple" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaqIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-gray-200 p-6 text-gray-700">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive CTA Strip */}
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
            Ready to Get Started?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mb-8 text-xl text-white/90"
          >
            Download our comprehensive 2026 brochure to learn more about our programs
            and admission process.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownload}
            disabled={isDownloading}
            className="relative mx-auto overflow-hidden rounded-full bg-white px-8 py-4 font-fredoka text-lg font-bold text-candy-teal shadow-xl transition-all hover:shadow-2xl disabled:cursor-not-allowed"
          >
            <motion.div
              className="absolute left-0 top-0 h-full bg-linear-to-r from-candy-purple to-candy-pink"
              initial={{ width: '0%' }}
              animate={{ width: isDownloading ? `${downloadProgress}%` : '0%' }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10 flex items-center gap-2">
              <Download className="h-5 w-5" />
              {isDownloading
                ? `Downloading... ${downloadProgress}%`
                : 'Download 2026 Brochure'}
            </span>
          </motion.button>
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
    </div>
  );
};

// Stat Counter Component
const StatCounter = ({ end, suffix, label }: { end: number; suffix: string; label: string }) => {
  const { count, countRef } = useCounter(end);

  return (
    <div ref={countRef} className="text-center">
      <div className="font-fredoka text-4xl font-bold text-candy-purple">
        {count}{suffix}
      </div>
      <div className="mt-2 text-sm text-gray-600">{label}</div>
    </div>
  );
};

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

// Timeline Item Component
const TimelineItem = ({
  time,
  activity,
  icon,
  index,
}: {
  time: string;
  activity: string;
  icon: string;
  index: number;
}) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ delay: 0.2 }}
      className={`flex items-center gap-8 ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {/* Content */}
      <div className={`flex-1 ${isEven ? 'text-right' : 'text-left'}`}>
        <div className="inline-block rounded-2xl border border-white/30 bg-white/40 p-6 backdrop-blur-lg">
          <div className="mb-2 flex items-center gap-2">
            <Clock className="h-5 w-5 text-candy-purple" />
            <span className="font-fredoka text-xl font-bold text-candy-purple">{time}</span>
          </div>
          <p className="text-lg text-gray-700">{activity}</p>
        </div>
      </div>

      {/* Center Icon */}
      <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-candy-purple to-candy-teal text-3xl shadow-lg">
        {icon}
      </div>

      {/* Spacer */}
      <div className="flex-1" />
    </motion.div>
  );
};

export default HomeContent;
