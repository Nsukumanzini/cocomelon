'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import {
  Heart,
  Shield,
  Smile,
  Lightbulb,
  Target,
  Eye,
  ChevronRight,
  Home,
  Award,
  GraduationCap,
  HeartPulse,
  BookCheck,
  Linkedin,
  Instagram,
} from 'lucide-react';

// Accreditation Badge Component
const AccreditationBadge = ({
  badge,
  index,
}: {
  badge: {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    tooltip: string;
    color: string;
  };
  index: number;
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5, type: 'spring' }}
      className="relative flex flex-col items-center"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {/* Badge Circle */}
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className={`relative w-32 h-32 rounded-full bg-linear-to-br ${badge.color} flex flex-col items-center justify-center shadow-lg overflow-hidden cursor-pointer group`}
      >
        {/* Shine Effect */}
        <motion.div
          className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent"
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatDelay: 5,
            ease: 'easeInOut',
          }}
        />

        {/* Icon */}
        <div className="relative z-10 text-white mb-1">{badge.icon}</div>
      </motion.div>

      {/* Badge Text */}
      <div className="mt-4 text-center">
        <h4 className="font-fredoka text-lg font-bold text-gray-900">{badge.title}</h4>
        <p className="text-sm text-candy-teal font-semibold">{badge.subtitle}</p>
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="absolute top-full mt-2 w-48 bg-gray-900 text-white text-xs rounded-lg p-3 shadow-xl z-20"
        >
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-gray-900" />
          {badge.tooltip}
        </motion.div>
      )}
    </motion.div>
  );
};

// Founder Card Component
const FounderCard = ({
  name,
  role,
  bio,
  rotation,
  linkedin,
  instagram,
  index,
  imageSrc,
}: {
  name: string;
  role: string;
  bio: string;
  rotation: number;
  linkedin?: string;
  instagram?: string;
  index: number;
  imageSrc: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.2,
        duration: 0.8,
        type: 'spring',
        stiffness: 100,
        damping: 15,
      }}
      whileHover={{ rotate: 0, scale: 1.05 }}
      className="bg-white rounded-2xl p-6 shadow-2xl cursor-pointer"
      style={{ rotate: rotation }}
    >
      {/* Real Image */}
      <div className="aspect-square rounded-lg mb-4 overflow-hidden relative">
        <Image
          src={imageSrc}
          alt={`${name}, ${role} at Cocomelon Dyondzo Academy`}
          fill
          className="object-cover object-top"
        />
      </div>

      {/* Name and Role */}
      <div className="mb-3">
        <h3 className="font-fredoka text-2xl font-bold text-candy-purple">{name}</h3>
        <p className="text-candy-teal font-semibold text-sm">{role}</p>
      </div>

      {/* Bio */}
      <p className="text-gray-600 text-sm leading-relaxed mb-4">{bio}</p>

      {/* Social Links */}
      <div className="flex gap-3 pt-3 border-t border-gray-100">
        {linkedin && (
          <motion.a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            <Linkedin size={18} />
          </motion.a>
        )}
        {instagram && (
          <motion.a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-linear-to-br from-purple-600 via-pink-600 to-orange-500 text-white transition-all"
          >
            <Instagram size={18} />
          </motion.a>
        )}
      </div>
    </motion.div>
  );
};

// Flip Card Component
const FlipCard = ({
  frontIcon,
  frontTitle,
  backText,
  gradient,
}: {
  frontIcon: React.ReactNode;
  frontTitle: string;
  backText: string;
  gradient: string;
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="h-96 perspective-1000"
      onHoverStart={() => setIsFlipped(true)}
      onHoverEnd={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
      >
        {/* Front */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-linear-to-br ${gradient} p-12 text-white shadow-2xl`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="mb-6">{frontIcon}</div>
          <h3 className="font-fredoka text-4xl font-bold">{frontTitle}</h3>
          <p className="text-white/80 text-sm mt-4">Hover or tap to reveal</p>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-3xl bg-white p-10 shadow-2xl border-4 border-gray-100"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <p className="text-center text-lg leading-relaxed text-gray-700">{backText}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const AboutPage = () => {
  // Mouse spotlight effect state
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const valuesRef = useRef<HTMLDivElement>(null);

  // Signature animation state
  const signatureRef = useRef<HTMLDivElement>(null);
  const isSignatureInView = useInView(signatureRef, { once: true });

  // Accreditation badges data
  const accreditations = [
    {
      icon: <Award className="h-12 w-12" />,
      title: 'SACE Registered',
      subtitle: 'Educators',
      tooltip: 'All our teachers are SACE registered for professional excellence',
      color: 'from-amber-400 to-yellow-500',
    },
    {
      icon: <GraduationCap className="h-12 w-12" />,
      title: 'Dept. of Education',
      subtitle: 'Registered',
      tooltip: 'Officially registered preschool with the Department of Education',
      color: 'from-teal-400 to-cyan-500',
    },
    {
      icon: <HeartPulse className="h-12 w-12" />,
      title: 'First Aid Certified',
      subtitle: 'Safe Environment',
      tooltip: 'All staff trained in pediatric first aid and CPR',
      color: 'from-pink-400 to-rose-500',
    },
    {
      icon: <BookCheck className="h-12 w-12" />,
      title: 'CAPS Aligned',
      subtitle: 'Grade R-2',
      tooltip: 'Our curriculum follows the South African CAPS standards',
      color: 'from-purple-400 to-indigo-500',
    },
  ];

  // Handle mouse move for spotlight
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (valuesRef.current) {
      const rect = valuesRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  // Core values data
  const coreValues = [
    {
      icon: <Shield className="h-12 w-12" />,
      title: 'Safety',
      description: 'Creating a secure environment where children can explore without worry',
    },
    {
      icon: <Lightbulb className="h-12 w-12" />,
      title: 'Creativity',
      description: 'Fostering imagination and innovative thinking every single day',
    },
    {
      icon: <Heart className="h-12 w-12" />,
      title: 'Respect',
      description: 'Teaching kindness, empathy, and the value of every individual',
    },
    {
      icon: <Smile className="h-12 w-12" />,
      title: 'Joy',
      description: 'Making learning fun, engaging, and filled with laughter',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="relative overflow-hidden bg-candy-purple/10 py-20">
        <div className="container relative z-10 mx-auto px-6">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex items-center gap-2 text-sm font-fredoka text-candy-purple"
          >
            <Link href="/" className="flex items-center gap-1 hover:text-candy-pink transition-colors">
              <Home size={16} />
              Home
            </Link>
            <ChevronRight size={16} />
            <span className="font-semibold">About Us</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-fredoka text-6xl font-bold text-candy-purple md:text-7xl"
          >
            Our Story
          </motion.h1>
        </div>
      </div>

      {/* Principal's Message - Paper Look */}
      <section className="bg-linear-to-b from-white to-purple-50 py-20">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center font-fredoka text-4xl font-bold text-candy-purple"
          >
            A Message from Our Principal
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: 0 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 1 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl rounded-lg bg-white p-12 shadow-2xl relative"
            style={{
              boxShadow: '0 10px 40px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)',
            }}
          >
            {/* Paper Texture Overlay */}
            <div className="absolute inset-0 bg-linear-to-br from-amber-50/30 to-yellow-50/30 rounded-lg pointer-events-none" />
            
            <div className="relative space-y-6 leading-relaxed text-gray-700">
              <p className="font-patrick-hand text-2xl text-candy-purple">Dear Parents and Guardians,</p>
              <p>
                My journey in education began long before Cocomelon Dyondzo Academy was founded. Growing up, I always felt a deep calling to lead and nurture—a passion that found its first home in my local church where I served as a Sunday School leader. It was there that I realized children are the most precious foundation of our community.
              </p>
              <p>
                My husband, Banga Edward, and I saw a need in our village. Having grown up without access to the high-quality education every child deserves, we made it our mission to change that cycle. In 2022, we opened our doors with just 5 children and a dream to see our village children grow up intelligent, confident, and empowered. Today, we are home to over 30 learners who walk through our doors daily to Learn, Play, Sing, and Grow. This academy is our heart, and we are honored to share it with your family.
              </p>

              <div className="pt-8" ref={signatureRef}>
                <p className="font-patrick-hand text-xl text-gray-600">With warmth and gratitude,</p>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isSignatureInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className="mt-4"
                >
                  <svg
                    width="200"
                    height="60"
                    viewBox="0 0 200 60"
                    fill="none"
                    className="text-candy-purple"
                  >
                    <motion.path
                      d="M10 40 Q 30 15, 50 40 T 90 40 Q 110 25, 130 40 Q 150 55, 170 30"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={isSignatureInView ? { pathLength: 1 } : { pathLength: 0 }}
                      transition={{ duration: 2, ease: 'easeInOut', delay: 0.5 }}
                    />
                  </svg>
                  <p className="font-patrick-hand text-xl text-candy-purple mt-2">
                    Palesa Prodance
                  </p>
                  <p className="text-sm text-gray-600">Principal & Founder</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Meet our Founders */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-fredoka text-4xl md:text-5xl font-bold text-candy-purple mb-3">
              The Hearts Behind the Magic
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Meet the passionate educators who built Cocomelon Dyondzo Academy from the ground up.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <FounderCard
              name="Palesa Prodance"
              role="Principal & Co-Founder"
              bio="With a deep passion for early childhood education, Palesa leads our academy with warmth and dedication. Her vision is to create a nurturing space where every child feels valued and inspired to learn."
              rotation={2}
              linkedin="#"
              instagram="#"
              index={0}
              imageSrc="/images/founders/founder1.jpg"
            />
            <FounderCard
              name="Banga Edward"
              role="Director & Co-Founder"
              bio="An experienced educator and administrator, Banga ensures our programs meet the highest standards. His commitment to quality education and child safety drives our operational excellence."
              rotation={-2}
              linkedin="#"
              instagram="#"
              index={1}
              imageSrc="/images/founders/founder2.jpg"
            />
          </div>
        </div>
      </section>

      {/* Our Journey Section */}
      <section className="bg-linear-to-b from-white to-purple-50 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative"
              >
                <div className="overflow-hidden rounded-3xl shadow-2xl">
                  <Image
                    src="/images/founders/founder-together.jpg"
                    alt="Palesa Prodance and Banga Edward, founders of Cocomelon Dyondzo Academy"
                    width={600}
                    height={500}
                    className="w-full h-auto object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-candy-yellow rounded-full p-6 shadow-xl">
                  <span className="text-5xl">❤️</span>
                </div>
              </motion.div>

              {/* Text */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="space-y-6"
              >
                <h2 className="font-fredoka text-4xl font-bold text-candy-purple">
                  Our Journey Together
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Palesa and Banga, a dynamic husband-and-wife team, founded Cocomelon Dyondzo Academy
                  with a shared vision: to create a school where children feel loved, safe, and excited
                  to learn every day.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Combining Palesa's expertise in early childhood education with Banga's operational
                  excellence, they've built more than just a school—they've created a family. Their
                  dedication to nurturing young minds has made Cocomelon Dyondzo Academy a trusted
                  name in the community.
                </p>
                <p className="font-patrick-hand text-2xl text-candy-pink">
                  "Together, we're shaping the future, one child at a time."
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Growth Stats Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-fredoka text-4xl font-bold text-candy-purple mb-4">
              Our Growth Story
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              From humble beginnings to a thriving learning community
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                stat: '2022',
                label: 'Founded',
                icon: '🎉',
                color: 'candy-purple',
                description: 'Started with a dream',
              },
              {
                stat: '600%',
                label: 'Growth',
                icon: '📈',
                color: 'candy-pink',
                description: 'From 5 to 30+ students',
              },
              {
                stat: '30+',
                label: 'Happy Learners',
                icon: '👨‍👩‍👧‍👦',
                color: 'candy-teal',
                description: 'And growing every day',
              },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className={`rounded-3xl bg-linear-to-br from-${item.color}/10 to-white p-8 border border-${item.color}/20 shadow-lg hover:shadow-2xl transition-all`}
              >
                <div className="text-5xl mb-4 text-center">{item.icon}</div>
                <div className={`font-fredoka text-4xl font-bold text-${item.color} text-center mb-2`}>
                  {item.stat}
                </div>
                <div className="font-fredoka text-xl font-semibold text-gray-900 text-center mb-2">
                  {item.label}
                </div>
                <p className="text-sm text-gray-600 text-center">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision - 3D Flip Cards */}
      <section className="py-20 bg-linear-to-b from-purple-50 to-white">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 text-center font-fredoka text-4xl font-bold text-candy-purple"
          >
            The Heart of Our School
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-12 text-center text-gray-600 text-lg"
          >
            Hover to discover what drives us forward
          </motion.p>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 max-w-5xl mx-auto">
            <FlipCard
              frontIcon={<Target className="h-20 w-20" />}
              frontTitle="Our Mission"
              backText="To provide a safe, nurturing, and stimulating environment where children can grow, explore, and develop a lifelong love of learning through play-based education and individualized attention."
              gradient="from-purple-500 to-pink-500"
            />
            <FlipCard
              frontIcon={<Eye className="h-20 w-20" />}
              frontTitle="Our Vision"
              backText="To be the leading foundation for lifelong learning in our community, creating a generation of curious, compassionate, and confident learners who will positively impact the world."
              gradient="from-teal-500 to-cyan-500"
            />
          </div>
        </div>
      </section>

      {/* Core Values - Spotlight Effect */}
      <section
        ref={valuesRef}
        onMouseMove={handleMouseMove}
        className="relative overflow-hidden bg-candy-purple py-20"
      >
        {/* Spotlight Effect */}
        <div
          className="pointer-events-none absolute z-0 transition-all duration-150"
          style={{
            left: mousePosition.x,
            top: mousePosition.y,
            width: '500px',
            height: '500px',
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)',
          }}
        />

        <div className="container relative z-10 mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center font-fredoka text-4xl font-bold text-white"
          >
            Our Core Values
          </motion.h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-3xl border-2 border-white/20 bg-white/10 p-8 backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/20 hover:scale-105"
              >
                <div className="mb-4 text-white">{value.icon}</div>
                <h3 className="mb-3 font-fredoka text-2xl font-bold text-white">
                  {value.title}
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Accreditations */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-fredoka text-4xl md:text-5xl font-bold text-candy-purple mb-3">
              Officially Recognized & Certified
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We uphold the highest standards of South African early childhood education.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-t-4 border-candy-teal"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {accreditations.map((badge, index) => (
                <AccreditationBadge key={index} badge={badge} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-linear-to-br from-candy-yellow/20 via-candy-pink/20 to-candy-teal/20 py-16">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="font-fredoka text-4xl font-bold text-candy-purple mb-4">
              Want to see us in action?
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Experience our vibrant learning environment firsthand and meet our amazing team!
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-candy-pink text-white font-fredoka font-semibold text-lg rounded-full hover:bg-pink-600 transition-colors shadow-lg"
              >
                📅 Book a School Tour
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
