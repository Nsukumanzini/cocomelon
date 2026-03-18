'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Baby,
  Users,
  GraduationCap,
  Music,
  Palette,
  BookOpen,
  Calculator,
  Globe,
  Heart,
  Utensils,
  Moon,
  Sun,
  Apple,
  Home,
  Clock,
  Download,
  FileText,
  Shirt,
  Calendar,
} from 'lucide-react';

type AgeGroup = '0-1' | '1-2' | '2-4' | 'gradeR' | 'grade1' | 'grade2' | 'grade3';

const ProgramsPage = () => {
  const [activeTab, setActiveTab] = useState<AgeGroup>('0-1');
  const [sectionHighlight, setSectionHighlight] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  
  // Ref for timeline animation
  const timelineRef = useRef<HTMLDivElement>(null);
  const isTimelineInView = useInView(timelineRef, { once: true, amount: 0.3 });

  // Program content data
  const programContent = {
    '0-1': {
      title: 'Baby Blossoms (0-1 Year Old)',
      icon: <Baby className="h-12 w-12" />,
      focus: 'Sensory Development & Nurturing Care',
      color: 'candy-purple',
      description: 'Our infant program provides a calm, loving environment where your baby can explore through gentle sensory experiences. We focus on bonding, tummy time, and meeting each baby\'s individual needs with a 1:3 teacher-to-child ratio.',
      dailyRoutine: [
        { time: '07:00', activity: 'Drop-off & Cuddles', icon: <Heart className="h-5 w-5" /> },
        { time: '08:00', activity: 'Feeding Time', icon: <Utensils className="h-5 w-5" /> },
        { time: '09:00', activity: 'Sensory Play', icon: <Sun className="h-5 w-5" /> },
        { time: '10:00', activity: 'Morning Nap', icon: <Moon className="h-5 w-5" /> },
        { time: '12:00', activity: 'Lunch & Bonding', icon: <Utensils className="h-5 w-5" /> },
        { time: '13:00', activity: 'Tummy Time', icon: <Baby className="h-5 w-5" /> },
        { time: '14:00', activity: 'Afternoon Nap', icon: <Moon className="h-5 w-5" /> },
        { time: '15:00', activity: 'Pick-up Time', icon: <Home className="h-5 w-5" /> },
      ],
      highlights: [
        'Gentle sensory exploration',
        'Motor skill development',
        'Secure attachment building',
        'Individualized feeding schedules',
      ],
    },
    '1-2': {
      title: 'Little Explorers (1-2 Years Old)',
      icon: <Baby className="h-12 w-12" />,
      focus: 'Sensory Development & Early Communication',
      color: 'candy-pink',
      description: 'Toddlers at this age are learning to walk, talk, and explore! Our program focuses on language development, sensory play, and nurturing care in a safe, stimulating environment.',
      dailyRoutine: [
        { time: '07:00', activity: 'Arrival & Free Play', icon: <Heart className="h-5 w-5" /> },
        { time: '08:30', activity: 'Breakfast', icon: <Utensils className="h-5 w-5" /> },
        { time: '09:00', activity: 'Sensory Play', icon: <Palette className="h-5 w-5" /> },
        { time: '10:00', activity: 'Snack Time', icon: <Apple className="h-5 w-5" /> },
        { time: '10:30', activity: 'Outdoor Play', icon: <Sun className="h-5 w-5" /> },
        { time: '12:00', activity: 'Lunch', icon: <Utensils className="h-5 w-5" /> },
        { time: '13:00', activity: 'Nap Time', icon: <Moon className="h-5 w-5" /> },
        { time: '15:00', activity: 'Home Time', icon: <Home className="h-5 w-5" /> },
      ],
      highlights: [
        'Early language stimulation',
        'Motor skill refinement',
        'Nurturing care & bonding',
        'Safe exploration spaces',
      ],
    },
    '2-4': {
      title: 'Toddler Explorers (2-4 Years Old)',
      icon: <Users className="h-12 w-12" />,
      focus: 'Social Skills & Potty Training',
      color: 'candy-yellow',
      description: 'Active toddlers thrive in our play-based program! We support social development, independence, potty training, and creative expression through music, art, and group activities.',
      funActivities: [
        { name: 'Music & Movement', icon: <Music className="h-6 w-6" />, color: 'from-purple-400 to-pink-400' },
        { name: 'Messy Play', icon: <Palette className="h-6 w-6" />, color: 'from-yellow-400 to-orange-400' },
        { name: 'Story Time', icon: <BookOpen className="h-6 w-6" />, color: 'from-teal-400 to-cyan-400' },
      ],
      dailyRoutine: [
        { time: '07:00', activity: 'Arrival & Free Play', icon: <Heart className="h-5 w-5" /> },
        { time: '08:30', activity: 'Breakfast', icon: <Utensils className="h-5 w-5" /> },
        { time: '09:00', activity: 'Circle Time', icon: <Users className="h-5 w-5" /> },
        { time: '10:00', activity: 'Snack Break', icon: <Apple className="h-5 w-5" /> },
        { time: '10:30', activity: 'Messy Play', icon: <Palette className="h-5 w-5" /> },
        { time: '12:00', activity: 'Lunch', icon: <Utensils className="h-5 w-5" /> },
        { time: '13:00', activity: 'Story & Rest Time', icon: <BookOpen className="h-5 w-5" /> },
        { time: '15:00', activity: 'Home Time', icon: <Home className="h-5 w-5" /> },
      ],
      highlights: [
        'Social play and sharing',
        'Potty training support',
        'Vocabulary building',
        'Creative expression',
      ],
    },
    gradeR: {
      title: 'Grade R Ready (4-6 Years)',
      icon: <GraduationCap className="h-12 w-12" />,
      focus: 'School Readiness & Foundation Phase Literacy',
      color: 'candy-teal',
      description: 'Our Grade R program prepares children for formal schooling through a structured yet playful curriculum. We focus on literacy, numeracy, and building the confidence needed to thrive in Grade 1.',
      subjects: [
        { name: 'Literacy & Phonics', icon: <BookOpen className="h-8 w-8" />, color: 'bg-purple-500' },
        { name: 'Math & Numbers', icon: <Calculator className="h-8 w-8" />, color: 'bg-teal-500' },
        { name: 'Life Skills', icon: <Globe className="h-8 w-8" />, color: 'bg-pink-500' },
      ],
      dailyRoutine: [
        { time: '07:00', activity: 'Drop-off', icon: <Heart className="h-5 w-5" /> },
        { time: '08:00', activity: 'Morning Assembly', icon: <Users className="h-5 w-5" /> },
        { time: '08:30', activity: 'Literacy Lesson', icon: <BookOpen className="h-5 w-5" /> },
        { time: '10:00', activity: 'Snack Time', icon: <Apple className="h-5 w-5" /> },
        { time: '10:30', activity: 'Math Activities', icon: <Calculator className="h-5 w-5" /> },
        { time: '12:00', activity: 'Lunch', icon: <Utensils className="h-5 w-5" /> },
        { time: '13:00', activity: 'Project Work', icon: <Palette className="h-5 w-5" /> },
        { time: '15:00', activity: 'Dismissal', icon: <Home className="h-5 w-5" /> },
      ],
      highlights: [
        'Reading readiness & phonics',
        'Mathematical concepts',
        'Problem-solving skills',
        'School routine preparation',
      ],
    },
    grade1: {
      title: 'Grade 1 Foundation (6-7 Years)',
      icon: <GraduationCap className="h-12 w-12" />,
      focus: 'Formal CAPS Curriculum & Core Subjects',
      color: 'candy-teal',
      description: 'Our Grade 1 program follows the South African CAPS curriculum with a focus on building strong foundations in literacy, mathematics, and life skills. Children learn through structured lessons and hands-on activities.',
      subjects: [
        { name: 'Home Language', icon: <BookOpen className="h-8 w-8" />, color: 'bg-teal-500' },
        { name: 'Mathematics', icon: <Calculator className="h-8 w-8" />, color: 'bg-teal-600' },
        { name: 'Life Skills', icon: <Globe className="h-8 w-8" />, color: 'bg-teal-400' },
      ],
      dailyRoutine: [
        { time: '07:00', activity: 'Arrival', icon: <Heart className="h-5 w-5" /> },
        { time: '08:00', activity: 'Assembly', icon: <Users className="h-5 w-5" /> },
        { time: '08:30', activity: 'Home Language', icon: <BookOpen className="h-5 w-5" /> },
        { time: '10:00', activity: 'Break', icon: <Apple className="h-5 w-5" /> },
        { time: '10:30', activity: 'Mathematics', icon: <Calculator className="h-5 w-5" /> },
        { time: '12:00', activity: 'Lunch', icon: <Utensils className="h-5 w-5" /> },
        { time: '13:00', activity: 'Life Skills', icon: <Globe className="h-5 w-5" /> },
        { time: '14:30', activity: 'Dismissal', icon: <Home className="h-5 w-5" /> },
      ],
      highlights: [
        'CAPS-aligned curriculum',
        'Reading & writing skills',
        'Basic arithmetic',
        'Social responsibility',
      ],
    },
    grade2: {
      title: 'Grade 2 Advancement (7-8 Years)',
      icon: <GraduationCap className="h-12 w-12" />,
      focus: 'CAPS Curriculum with Enhanced Learning',
      color: 'candy-pink',
      description: 'Building on Grade 1 foundations, our Grade 2 program deepens children\'s understanding of core subjects. We focus on independent reading, problem-solving, and critical thinking skills.',
      subjects: [
        { name: 'Home Language', icon: <BookOpen className="h-8 w-8" />, color: 'bg-pink-500' },
        { name: 'Mathematics', icon: <Calculator className="h-8 w-8" />, color: 'bg-pink-600' },
        { name: 'Life Skills', icon: <Globe className="h-8 w-8" />, color: 'bg-pink-400' },
      ],
      dailyRoutine: [
        { time: '07:00', activity: 'Arrival', icon: <Heart className="h-5 w-5" /> },
        { time: '08:00', activity: 'Morning Assembly', icon: <Users className="h-5 w-5" /> },
        { time: '08:30', activity: 'Home Language', icon: <BookOpen className="h-5 w-5" /> },
        { time: '10:00', activity: 'Break Time', icon: <Apple className="h-5 w-5" /> },
        { time: '10:30', activity: 'Mathematics', icon: <Calculator className="h-5 w-5" /> },
        { time: '12:00', activity: 'Lunch Break', icon: <Utensils className="h-5 w-5" /> },
        { time: '13:00', activity: 'Life Skills', icon: <Globe className="h-5 w-5" /> },
        { time: '14:30', activity: 'Home Time', icon: <Home className="h-5 w-5" /> },
      ],
      highlights: [
        'Advanced literacy skills',
        'Multiplication & division',
        'Independent learning',
        'Creative problem-solving',
      ],
    },
    grade3: {
      title: 'Grade 3 Expansion (9 Years)',
      icon: <GraduationCap className="h-12 w-12" />,
      focus: 'CAPS Continuation & Leadership Skills',
      color: 'candy-pink',
      description:
        'Continuing the journey! We are expanding our CAPS curriculum to support our growing learners.',
      subjects: [
        { name: 'Home Language', icon: <BookOpen className="h-8 w-8" />, color: 'bg-pink-500' },
        { name: 'Mathematics', icon: <Calculator className="h-8 w-8" />, color: 'bg-pink-600' },
        { name: 'Life Skills', icon: <Globe className="h-8 w-8" />, color: 'bg-pink-400' },
      ],
      dailyRoutine: [
        { time: '07:00', activity: 'Arrival & Settle', icon: <Heart className="h-5 w-5" /> },
        { time: '08:00', activity: 'Morning Assembly', icon: <Users className="h-5 w-5" /> },
        { time: '08:30', activity: 'Home Language', icon: <BookOpen className="h-5 w-5" /> },
        { time: '10:00', activity: 'Break Time', icon: <Apple className="h-5 w-5" /> },
        { time: '10:30', activity: 'Mathematics', icon: <Calculator className="h-5 w-5" /> },
        { time: '12:00', activity: 'Lunch', icon: <Utensils className="h-5 w-5" /> },
        { time: '13:00', activity: 'Life Skills & Projects', icon: <Globe className="h-5 w-5" /> },
        { time: '14:30', activity: 'Home Time', icon: <Home className="h-5 w-5" /> },
      ],
      highlights: [
        'CAPS-aligned Grade 3 expansion',
        'Leadership & responsibility roles',
        'Stronger numeracy & literacy foundations',
        'Project-based learning for confident Grade 4 readiness',
      ],
    },
  };

  const sectionIds: Record<AgeGroup, string> = {
    '0-1': 'baby-0-1',
    '1-2': 'baby-1-2',
    '2-4': 'toddler-2-4',
    gradeR: 'grade-r',
    grade1: 'grade-1',
    grade2: 'grade-2',
    grade3: 'grade-3',
  };

  const hashToTab: Record<string, AgeGroup> = {
    '#baby-0-1': '0-1',
    '#baby-1-2': '1-2',
    '#toddler-2-4': '2-4',
    '#grade-r': 'gradeR',
    '#grade-1': 'grade1',
    '#grade-2': 'grade2',
    '#grade-3': 'grade3',
  };

  const tabItems: Array<{ key: AgeGroup; label: string; icon: React.ReactNode; comingSoon?: boolean }> = [
    { key: '0-1', label: '0-1 Year', icon: <Baby className="h-5 w-5" /> },
    { key: '1-2', label: '1-2 Years', icon: <Baby className="h-5 w-5" /> },
    { key: '2-4', label: '2-4 Years', icon: <Users className="h-5 w-5" /> },
    { key: 'gradeR', label: 'Grade R', icon: <GraduationCap className="h-5 w-5" /> },
    { key: 'grade1', label: 'Grade 1', icon: <BookOpen className="h-5 w-5" /> },
    { key: 'grade2', label: 'Grade 2', icon: <Calculator className="h-5 w-5" /> },
    { key: 'grade3', label: 'Grade 3', icon: <GraduationCap className="h-5 w-5" />, comingSoon: true },
  ];

  const fees = [
    { name: '0-1 Year Old', fullDay: 500, halfDay: null, highlight: false },
    { name: '1-2 Years Old', fullDay: 400, halfDay: null, highlight: false },
    { name: '2-4 Years Old', fullDay: 450, halfDay: null, highlight: false },
    { name: 'Grade R', fullDay: 600, halfDay: null, highlight: true },
    { name: 'Grade 1', fullDay: 700, halfDay: null, highlight: true },
    { name: 'Grade 2', fullDay: 800, halfDay: null, highlight: false },
  ];

  const formatCurrency = (amount: number) => `R${Math.round(amount).toLocaleString('en-ZA')}`;

  const formatAmount = (amount: number) =>
    billingCycle === 'monthly' ? formatCurrency(amount) : formatCurrency(amount * 0.9);

  const annualTotal = (amount: number) =>
    billingCycle === 'monthly' ? formatCurrency(amount * 12) : formatCurrency(amount * 10.8);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;

    const applyHash = () => {
      const hash = window.location.hash;
      const targetTab = hashToTab[hash];
      if (targetTab) {
        setActiveTab(targetTab);
        setSectionHighlight(true);
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => setSectionHighlight(false), 1200);
        const el = document.getElementById(sectionIds[targetTab]);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('hashchange', applyHash);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Wavy Divider */}
      <div className="relative overflow-hidden bg-linear-to-br from-candy-purple via-candy-pink to-candy-teal py-32">
        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-fredoka text-6xl font-bold text-white md:text-7xl mb-6"
          >
            Learning is an Adventure!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-2xl text-white/95 font-nunito"
          >
            Tailored education for every stage of childhood
          </motion.p>
        </div>

        {/* Wavy Bottom Divider */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg
            viewBox="0 0 1440 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0,50 Q360,20 720,50 T1440,50 L1440,100 L0,100 Z"
              fill="white"
            />
          </svg>
        </div>
      </div>

      {/* Interactive Program Tabs with Sliding Pill */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center overflow-x-auto scrollbar-hide"
          >
            <div className="inline-flex rounded-full bg-gray-100 p-2 shadow-lg min-w-max">
              <motion.div className="relative flex gap-2">
                {(() => {
                  const activeIndex = Math.max(0, tabItems.findIndex((t) => t.key === activeTab));
                  const pillWidth = 100 / tabItems.length;
                  return (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-y-0 rounded-full bg-linear-to-r from-candy-purple via-candy-pink to-candy-teal"
                      style={{
                        width: `${pillWidth}%`,
                        left: `${activeIndex * pillWidth}%`,
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  );
                })()}

                {/* Tab Buttons */}
                {tabItems.map((tab) => (
                  <TabButton
                    key={tab.key}
                    label={tab.label}
                    icon={tab.icon}
                    active={activeTab === tab.key}
                    comingSoon={tab.comingSoon}
                    onClick={() => setActiveTab(tab.key)}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dynamic Content Area with Fade & Slide Animation */}
      <section className="bg-linear-to-b from-white to-purple-50 py-16">
        <div className="container mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-6xl"
            >
              <motion.div
                id={sectionIds[activeTab]}
                className={`rounded-3xl bg-white p-12 shadow-2xl scroll-mt-24 ${
                  activeTab === 'grade3' ? 'border-2 border-dashed border-candy-pink/60' : ''
                }`}
                style={activeTab === 'grade3' ? { filter: 'grayscale(0.5)' } : undefined}
                animate={{
                  boxShadow: sectionHighlight
                    ? '0 0 0 6px rgba(236, 72, 153, 0.25), 0 25px 60px rgba(0,0,0,0.08)'
                    : '0 25px 60px rgba(0,0,0,0.08)',
                }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 220, damping: 24 }}
              >
                {/* Program Header */}
                <div className="mb-8 flex flex-wrap items-center gap-4 justify-between">
                  <div className="rounded-full bg-candy-purple/10 p-4 text-candy-purple">
                    {programContent[activeTab].icon}
                  </div>
                  <div>
                    <h2 className="font-fredoka text-4xl font-bold text-candy-purple">
                      {programContent[activeTab].title}
                    </h2>
                    <p className="font-fredoka text-lg text-candy-teal">
                      {programContent[activeTab].focus}
                    </p>
                  </div>
                  {activeTab === 'grade3' && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                      className="inline-flex items-center gap-2 rounded-full bg-candy-pink/15 px-4 py-2 font-fredoka text-sm font-bold text-candy-pink border border-candy-pink/40 animate-pulse"
                    >
                      Coming Soon: 2027
                    </motion.span>
                  )}
                </div>

                <p className="mb-8 text-lg leading-relaxed text-gray-700">
                  {programContent[activeTab].description}
                </p>

                {/* Content Specific to Each Age Group */}
                {(activeTab === '0-1' || activeTab === '1-2') && (
                  <div className="mb-8">
                    <h3 className="mb-4 font-fredoka text-2xl font-bold text-gray-900">
                      Program Highlights
                    </h3>
                    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {programContent[activeTab].highlights.map((item, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center gap-3 rounded-lg bg-purple-50 p-4"
                        >
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-candy-purple text-white">
                            ✓
                          </div>
                          <span className="font-nunito text-gray-700">{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === '2-4' && (
                  <div className="mb-8">
                    <h3 className="mb-6 font-fredoka text-2xl font-bold text-gray-900">
                      Fun Activities
                    </h3>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                      {programContent['2-4'].funActivities.map((activity, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.15 }}
                          whileHover={{ scale: 1.05, rotate: 2 }}
                          className={`flex flex-col items-center rounded-3xl bg-linear-to-br ${activity.color} p-8 text-white shadow-lg`}
                        >
                          <div className="mb-4">{activity.icon}</div>
                          <h4 className="font-fredoka text-xl font-bold">{activity.name}</h4>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {(activeTab === 'gradeR' || activeTab === 'grade1' || activeTab === 'grade2' || activeTab === 'grade3') && (
                  <div className="mb-8">
                    <h3 className="mb-6 font-fredoka text-2xl font-bold text-gray-900">
                      Subject Areas
                    </h3>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                      {programContent[activeTab].subjects.map((subject, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.15 }}
                          whileHover={{ y: -10 }}
                          className="flex flex-col items-center rounded-2xl border-4 border-gray-200 bg-white p-8 shadow-lg"
                        >
                          <div className={`mb-4 rounded-full ${subject.color} p-4 text-white`}>
                            {subject.icon}
                          </div>
                          <h4 className="font-fredoka text-lg font-bold text-gray-900">
                            {subject.name}
                          </h4>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {(activeTab === '0-1' || activeTab === '1-2' || activeTab === '2-4') && (
                  <div className="mb-8">
                    <h3 className="mb-4 font-fredoka text-2xl font-bold text-gray-900">
                      Key Highlights
                    </h3>
                    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {programContent[activeTab].highlights.map((item, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center gap-3 rounded-lg bg-yellow-50 p-4"
                        >
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-candy-yellow text-white">
                            ✓
                          </div>
                          <span className="font-nunito text-gray-700">{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}

                {(activeTab === 'gradeR' || activeTab === 'grade1' || activeTab === 'grade2' || activeTab === 'grade3') && (
                  <div className="mb-8">
                    <h3 className="mb-4 font-fredoka text-2xl font-bold text-gray-900">
                      Program Highlights
                    </h3>
                    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {programContent[activeTab].highlights.map((item, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center gap-3 rounded-lg bg-teal-50 p-4"
                        >
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-candy-teal text-white">
                            ✓
                          </div>
                          <span className="font-nunito text-gray-700">{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Daily Routine Timeline */}
      <section ref={timelineRef} className="bg-white py-20">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center font-fredoka text-5xl font-bold text-candy-purple"
          >
            A Typical Day
          </motion.h2>

          <div className="mx-auto max-w-4xl">
            <div className="relative">
              {/* Vertical Dashed Line */}
              <div className="absolute left-8 top-0 bottom-0 w-1">
                <motion.div
                  className="h-full w-full border-l-4 border-dashed border-candy-teal"
                  initial={{ scaleY: 0 }}
                  animate={isTimelineInView ? { scaleY: 1 } : { scaleY: 0 }}
                  transition={{ duration: 2, ease: 'easeInOut' }}
                  style={{ transformOrigin: 'top' }}
                />
              </div>

              {/* Timeline Items */}
              <div className="space-y-8">
                {programContent[activeTab].dailyRoutine.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    animate={isTimelineInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                    transition={{ delay: index * 0.15, duration: 0.5 }}
                    className="relative flex items-center gap-6 pl-20"
                  >
                    {/* Time Circle */}
                    <div className="absolute left-0 flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-candy-purple to-candy-teal shadow-xl text-white">
                      {item.icon}
                    </div>

                    {/* Activity Card */}
                    <div className="flex-1 rounded-2xl bg-linear-to-r from-purple-50 to-teal-50 p-6 shadow-md">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-fredoka text-2xl font-bold text-candy-purple">
                            {item.time}
                          </p>
                          <p className="text-lg text-gray-700">{item.activity}</p>
                        </div>
                        <Clock className="h-8 w-8 text-candy-teal" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tuition & Fees */}
      <section className="bg-linear-to-b from-teal-50 to-white py-20">
        <div className="container mx-auto px-6">
          <div className="mx-auto flex max-w-6xl flex-col gap-8">
            <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
              <div>
                <h2 className="font-fredoka text-4xl font-bold text-candy-purple">
                  Investment in Your Child's Future
                </h2>
                <p className="mt-2 max-w-2xl text-lg text-gray-700">
                  Choose the plan that fits your family's rhythm. Switch between monthly and annual (save 10%) to see what works best.
                </p>
              </div>

              {/* Billing Toggle */}
              <div className="relative w-full max-w-md rounded-full bg-white/70 p-2 shadow-inner backdrop-blur-md border border-white/60">
                <motion.div
                  layoutId="billingPill"
                  className="absolute top-2 bottom-2 w-[48%] rounded-full bg-candy-pink shadow-lg"
                  style={{ left: billingCycle === 'monthly' ? '6px' : 'calc(50% + 6px)' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                />
                <div className="relative grid grid-cols-2 text-center font-fredoka text-lg">
                  <button
                    className={`relative z-10 px-4 py-2 transition-colors ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-700'}`}
                    onClick={() => setBillingCycle('monthly')}
                  >
                    Monthly
                  </button>
                  <button
                    className={`relative z-10 px-4 py-2 transition-colors ${billingCycle === 'annual' ? 'text-white' : 'text-gray-700'}`}
                    onClick={() => setBillingCycle('annual')}
                  >
                    Annual (Save 10%)
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white/60 p-6 shadow-2xl backdrop-blur-xl border border-white/60">
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto w-full">
                <div className="rounded-2xl border border-white/60 shadow-lg">
                  <table className="min-w-full divide-y divide-white/70">
                    <thead className="bg-linear-to-r from-candy-purple/90 to-candy-pink/90 text-white">
                      <tr>
                        <th className="px-3 py-3 md:px-6 md:py-4 text-left font-fredoka text-sm md:text-lg">Program</th>
                        <th className="px-3 py-3 md:px-6 md:py-4 text-left font-fredoka text-sm md:text-lg">Monthly Fee</th>
                        <th className="px-3 py-3 md:px-6 md:py-4 text-left font-fredoka text-sm md:text-lg">Monthly (Half Day)</th>
                        <th className="px-3 py-3 md:px-6 md:py-4 text-left font-fredoka text-sm md:text-lg">Annual Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/60 bg-white/70">
                      {fees.map((fee) => {
                        const isGlow = fee.highlight;
                        return (
                          <tr
                            key={fee.name}
                            className={`${isGlow ? 'shadow-[0_12px_40px_rgba(147,51,234,0.16)] bg-white/90' : ''}`}
                          >
                            <td className="px-3 py-3 md:px-6 md:py-4 font-fredoka text-sm md:text-lg text-gray-900">{fee.name}</td>
                            <td className="px-3 py-3 md:px-6 md:py-4 text-gray-800 font-semibold text-sm md:text-base">{formatAmount(fee.fullDay)}</td>
                            <td className="px-3 py-3 md:px-6 md:py-4 text-gray-800 font-semibold text-sm md:text-base">{fee.halfDay ? formatAmount(fee.halfDay) : '—'}</td>
                            <td className="px-3 py-3 md:px-6 md:py-4 text-candy-purple font-bold text-sm md:text-base">{annualTotal(fee.fullDay)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile Card Stack */}
              <div className="grid grid-cols-1 gap-4 md:hidden">
                {fees.map((fee) => {
                  const isGlow = fee.highlight;
                  return (
                    <div
                      key={fee.name}
                      className={`rounded-2xl border border-white/70 bg-white/80 p-5 shadow-lg backdrop-blur ${isGlow ? 'shadow-[0_12px_40px_rgba(147,51,234,0.16)] ring-1 ring-candy-purple/20' : ''}`}
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-fredoka text-xl font-bold text-candy-purple">{fee.name}</h4>
                        <span className="rounded-full bg-candy-teal/10 px-3 py-1 text-sm font-semibold text-candy-teal">
                          {billingCycle === 'annual' ? 'Annual • Save 10%' : 'Monthly'}
                        </span>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-700">
                        <div className="rounded-xl bg-purple-50 p-3">
                          <p className="font-semibold text-gray-900">Monthly Fee</p>
                          <p className="text-lg font-bold text-candy-purple">{formatAmount(fee.fullDay)}</p>
                        </div>
                        <div className="rounded-xl bg-pink-50 p-3">
                          <p className="font-semibold text-gray-900">Monthly (Half Day)</p>
                          <p className="text-lg font-bold text-candy-pink">{fee.halfDay ? formatAmount(fee.halfDay) : '—'}</p>
                        </div>
                        <div className="col-span-2 rounded-xl bg-teal-50 p-3">
                          <p className="font-semibold text-gray-900">Annual Total</p>
                          <p className="text-lg font-bold text-candy-teal">{annualTotal(fee.fullDay)}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-dashed border-candy-purple/30 bg-white/70 p-4 text-gray-700 shadow-inner">
                <p className="font-fredoka text-lg font-bold text-candy-purple">Note</p>
                <p className="text-sm text-gray-700 mt-1">All tuition fees listed are charged monthly.</p>
                <ul className="mt-2 space-y-1 text-sm">
                  <li>Registration Fee: R300</li>
                  <li>Aftercare: R400/month</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Uniform & Weekly Dress Code */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-fredoka text-4xl font-bold text-candy-purple mb-4">
                Uniform & Weekly Dress Code
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Smart, comfy, and practical for every learning adventure.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl bg-linear-to-br from-candy-purple/10 to-candy-pink/10 p-8 border border-candy-purple/20"
              >
                <h3 className="font-fredoka text-2xl font-bold text-candy-purple mb-6 flex items-center gap-3">
                  <Shirt className="h-7 w-7" />
                  Uniform Price List
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/80 p-4 border border-candy-pink/20">
                    <p className="font-fredoka text-lg font-bold text-candy-pink mb-3">Girls</p>
                    <div className="space-y-2">
                      {[
                        { item: 'Tunic', price: 'R180' },
                        { item: 'Skirt', price: 'R150' },
                        { item: 'School Dress', price: 'R180' },
                        { item: 'School Shirt', price: 'R150' },
                        { item: 'Tracksuit', price: 'R450' },
                        { item: 'School Shoes', price: 'R400' },
                      ].map((uniform) => (
                        <div key={uniform.item} className="flex items-center justify-between rounded-xl bg-pink-50/60 px-3 py-2">
                          <span className="text-gray-800">{uniform.item}</span>
                          <span className="font-fredoka font-bold text-candy-pink">{uniform.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/80 p-4 border border-candy-purple/20">
                    <p className="font-fredoka text-lg font-bold text-candy-purple mb-3">Boys</p>
                    <div className="space-y-2">
                      {[
                        { item: 'School Shirt', price: 'R150' },
                        { item: 'School Trousers', price: 'R120' },
                        { item: 'Tracksuit', price: 'R450' },
                        { item: 'School Shoes', price: 'R400' },
                        { item: 'School Hat', price: 'R50' },
                        { item: 'School Bag', price: 'R350' },
                      ].map((uniform) => (
                        <div key={uniform.item} className="flex items-center justify-between rounded-xl bg-purple-50/60 px-3 py-2">
                          <span className="text-gray-800">{uniform.item}</span>
                          <span className="font-fredoka font-bold text-candy-purple">{uniform.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-4 p-4 rounded-xl bg-white/70 border border-candy-purple/20 text-sm text-gray-700">
                  Closed-toe shoes keep tiny toes safe. Cocomelon T-shirts are available in the office for dress-down days.
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl bg-linear-to-br from-candy-teal/10 to-candy-yellow/10 p-8 border border-candy-teal/20"
              >
                <h3 className="font-fredoka text-2xl font-bold text-candy-teal mb-6 flex items-center gap-3">
                  <Calendar className="h-7 w-7" />
                  Weekly Dress Schedule
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {[
                    { day: 'Mon', outfit: 'Tunic Day', color: 'purple' },
                    { day: 'Tue', outfit: 'Skirt/Trousers & T-shirt Day', color: 'pink' },
                    { day: 'Wed', outfit: 'Tunic Day', color: 'teal' },
                    { day: 'Thu', outfit: 'Skirt/Trousers & T-shirt Day', color: 'yellow' },
                    { day: 'Fri', outfit: 'Casual Friday (Jeans & T-shirt)', color: 'pink' },
                  ].map((schedule) => (
                    <div
                      key={schedule.day}
                      className={`rounded-2xl bg-white/85 px-4 py-3 shadow-sm border border-candy-${schedule.color}/30`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-fredoka text-lg font-bold text-gray-900">{schedule.day}</span>
                        <span className={`h-3 w-3 rounded-full bg-candy-${schedule.color}`}></span>
                      </div>
                      <p className="text-sm text-gray-700 leading-snug">{schedule.outfit}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Downloadable Prospectus - Notice Board Style */}
      <section className="bg-linear-to-b from-purple-50 to-white py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, rotate: -2 }}
            whileInView={{ opacity: 1, rotate: 1 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl"
          >
            <div className="relative rounded-3xl bg-amber-50 p-12 shadow-2xl border-4 border-amber-200"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 30px, rgba(0,0,0,.05) 30px, rgba(0,0,0,.05) 31px)',
              }}
            >
              {/* Push Pins */}
              <div className="absolute -top-3 left-10 h-6 w-6 rounded-full bg-red-500 shadow-lg" />
              <div className="absolute -top-3 right-10 h-6 w-6 rounded-full bg-blue-500 shadow-lg" />

              <div className="text-center">
                <div className="mb-6 flex justify-center">
                  <div className="rounded-full bg-candy-purple/10 p-6">
                    <FileText className="h-16 w-16 text-candy-purple" />
                  </div>
                </div>

                <h3 className="mb-4 font-fredoka text-3xl font-bold text-gray-900">
                  Want All the Details?
                </h3>
                <p className="mb-8 text-lg text-gray-700">
                  Download our comprehensive curriculum guide and fee structure to learn more about our programs.
                </p>

                <motion.a
                  href="#"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 rounded-full bg-linear-to-r from-candy-purple to-candy-pink px-8 py-4 font-fredoka text-lg font-bold text-white shadow-xl transition-all hover:shadow-2xl"
                >
                  <Download className="h-6 w-6" />
                  Download Full Prospectus (PDF)
                </motion.a>

                <p className="mt-4 text-sm text-gray-600">
                  Includes: Curriculum details, Fee structure, Class schedules & Enrollment forms
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

// Tab Button Component
const TabButton = ({
  label,
  icon,
  active,
  comingSoon = false,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  active: boolean;
  comingSoon?: boolean;
  onClick: () => void;
}) => (
  <motion.button
    onClick={onClick}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className={`relative z-10 flex items-center gap-2 rounded-full px-8 py-4 font-fredoka text-lg font-semibold transition-colors ${
      active ? 'text-white' : 'text-gray-700'
    } ${comingSoon && !active ? 'border-2 border-dashed border-candy-pink/60 text-gray-500 filter grayscale' : ''}`}
  >
    {icon}
    {label}
    {comingSoon && (
      <span className="rounded-full bg-candy-pink/15 px-3 py-1 text-xs font-semibold text-candy-pink border border-candy-pink/40 animate-pulse">
        2027
      </span>
    )}
  </motion.button>
);

export default ProgramsPage;
