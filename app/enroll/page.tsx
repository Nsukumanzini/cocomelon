'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Heart, Calendar, ArrowRight, ArrowLeft, Check, Home as HomeIcon, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';
import Link from 'next/link';

const EnrollPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  
  // Step 1: Parent Information
  const [parentData, setParentData] = useState({
    fullName: '',
    relationship: '',
    mobile: '',
    email: '',
  });

  // Step 2: Child Information
  const [childData, setChildData] = useState({
    childName: '',
    dateOfBirth: '',
    program: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check if Step 1 is complete
  const isStep1Complete = 
    parentData.fullName.trim() !== '' &&
    parentData.relationship.trim() !== '' &&
    parentData.mobile.trim() !== '' &&
    parentData.email.trim() !== '';

  // Check if Step 2 is complete
  const isStep2Complete = 
    childData.childName.trim() !== '' &&
    childData.dateOfBirth.trim() !== '' &&
    childData.program.trim() !== '';

  const handleNextStep = () => {
    if (currentStep === 1 && isStep1Complete) {
      setCurrentStep(2);
    }
  };

  const handlePrevStep = () => {
    if (currentStep === 2) {
      setCurrentStep(1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isStep2Complete) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setCurrentStep(3);

    // Massive confetti explosion!
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: NodeJS.Timeout = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#A855F7', '#EC4899', '#14B8A6', '#FACC15'],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#A855F7', '#EC4899', '#14B8A6', '#FACC15'],
      });
    }, 250);
  };

  const steps = [
    { number: 1, label: 'Parent Info' },
    { number: 2, label: 'Child Info' },
    { number: 3, label: 'Success' },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-teal-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Progress Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-fredoka font-bold text-center text-candy-purple mb-8">
            Join Our Family! 🎈
          </h1>

          {/* Progress Bar */}
          <div className="flex items-center justify-between relative">
            {/* Progress Line */}
            <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 -z-10" />
            <motion.div
              className="absolute top-6 left-0 h-1 bg-candy-pink -z-10"
              initial={{ width: '0%' }}
              animate={{ 
                width: currentStep === 1 ? '0%' : currentStep === 2 ? '50%' : '100%' 
              }}
              transition={{ duration: 0.5 }}
            />

            {steps.map((step, index) => (
              <div key={step.number} className="flex flex-col items-center gap-2 bg-white px-4 py-2 rounded-lg">
                <motion.div
                  animate={{
                    scale: currentStep >= step.number ? 1 : 0.9,
                    boxShadow: currentStep >= step.number 
                      ? '0 0 20px rgba(236, 72, 153, 0.5)' 
                      : '0 0 0 rgba(0, 0, 0, 0)',
                  }}
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-fredoka font-bold text-lg transition-colors ${
                    currentStep >= step.number
                      ? 'bg-candy-pink text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {currentStep > step.number ? <Check size={24} /> : step.number}
                </motion.div>
                <span className={`font-fredoka text-sm ${
                  currentStep >= step.number ? 'text-candy-pink' : 'text-gray-400'
                }`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Form Container */}
        <motion.div
          layout
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-candy-yellow/10 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-candy-teal/10 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-candy-teal/10 rounded-full blur-3xl -z-10" />

          <AnimatePresence mode="wait">
            {/* Step 1: Parent Information */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-candy-purple/10 flex items-center justify-center">
                    <User className="text-candy-purple" size={24} />
                  </div>
                  <h2 className="text-3xl font-fredoka font-bold text-candy-purple">
                    Tell Us About You
                  </h2>
                </div>

                <p className="text-gray-600 font-nunito mb-8">
                  We'd love to get to know the wonderful parent behind this application!
                </p>

                <div className="space-y-6">
                  {/* Full Name */}
                  <div>
                    <label className="block font-fredoka font-semibold text-candy-purple mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={parentData.fullName}
                      onChange={(e) => setParentData({ ...parentData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-candy-pink focus:ring-2 focus:ring-candy-pink/20 outline-none transition-all font-nunito"
                      placeholder="e.g., Sarah Johnson"
                    />
                  </div>

                  {/* Relationship to Child */}
                  <div>
                    <label className="block font-fredoka font-semibold text-candy-purple mb-2">
                      Relationship to Child *
                    </label>
                    <select
                      value={parentData.relationship}
                      onChange={(e) => setParentData({ ...parentData, relationship: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-candy-pink focus:ring-2 focus:ring-candy-pink/20 outline-none transition-all font-nunito"
                    >
                      <option value="">Select relationship</option>
                      <option value="Mother">Mother</option>
                      <option value="Father">Father</option>
                      <option value="Guardian">Guardian</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className="block font-fredoka font-semibold text-candy-purple mb-2">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      value={parentData.mobile}
                      onChange={(e) => setParentData({ ...parentData, mobile: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-candy-pink focus:ring-2 focus:ring-candy-pink/20 outline-none transition-all font-nunito"
                      placeholder="e.g., +27 11 123 4567"
                    />
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block font-fredoka font-semibold text-candy-purple mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={parentData.email}
                      onChange={(e) => setParentData({ ...parentData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-candy-pink focus:ring-2 focus:ring-candy-pink/20 outline-none transition-all font-nunito"
                      placeholder="e.g., sarah@example.com"
                    />
                  </div>
                </div>

                {/* Next Button */}
                <motion.button
                  onClick={handleNextStep}
                  disabled={!isStep1Complete}
                  whileHover={{ scale: isStep1Complete ? 1.02 : 1 }}
                  whileTap={{ scale: isStep1Complete ? 0.98 : 1 }}
                  className={`w-full mt-8 py-4 rounded-full font-fredoka font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                    isStep1Complete
                      ? 'bg-linear-to-r from-candy-purple to-candy-pink text-white shadow-lg hover:shadow-xl'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Next: Child's Details
                  <ArrowRight size={20} />
                </motion.button>
              </motion.div>
            )}

            {/* Step 2: Child Information */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-candy-pink/10 flex items-center justify-center">
                    <Heart className="text-candy-pink" size={24} />
                  </div>
                  <h2 className="text-3xl font-fredoka font-bold text-candy-purple">
                    About Your Little One
                  </h2>
                </div>

                <p className="text-gray-600 font-nunito mb-8">
                  Help us prepare the perfect learning environment for your child!
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Child's Name */}
                  <div>
                    <label className="block font-fredoka font-semibold text-candy-purple mb-2">
                      Child's Name *
                    </label>
                    <input
                      type="text"
                      value={childData.childName}
                      onChange={(e) => setChildData({ ...childData, childName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-candy-pink focus:ring-2 focus:ring-candy-pink/20 outline-none transition-all font-nunito"
                      placeholder="e.g., Emma Johnson"
                    />
                  </div>

                  {/* Date of Birth */}
                  <div>
                    <label className="font-fredoka font-semibold text-candy-purple mb-2 flex items-center gap-2">
                      <Calendar size={18} />
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      value={childData.dateOfBirth}
                      onChange={(e) => setChildData({ ...childData, dateOfBirth: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-candy-pink focus:ring-2 focus:ring-candy-pink/20 outline-none transition-all font-nunito"
                    />
                  </div>

                  {/* Program Selection */}
                  <div>
                    <label className="block font-fredoka font-semibold text-candy-purple mb-2">
                      Select Program *
                    </label>
                    <select
                      value={childData.program}
                      onChange={(e) => setChildData({ ...childData, program: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-candy-pink focus:ring-2 focus:ring-candy-pink/20 outline-none transition-all font-nunito"
                    >
                      <option value="">Choose a program</option>
                      <option value="Babies">Babies (3 months - 18 months)</option>
                      <option value="Toddlers">Toddlers (18 months - 3 years)</option>
                      <option value="Grade R">Grade R (4 - 6 years)</option>
                    </select>
                  </div>

                  {/* Special Note for Babies */}
                  <AnimatePresence>
                    {childData.program === 'Babies' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-candy-teal/10 border-2 border-candy-teal/30 rounded-xl p-4"
                      >
                        <p className="font-nunito text-candy-teal font-semibold flex items-center gap-2">
                          <span className="text-2xl">🍼</span>
                          We have special nursery spots available!
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Required Documentation Checklist */}
                  <div className="bg-candy-yellow/10 border-2 border-candy-yellow/30 rounded-xl p-6">
                    <h3 className="font-fredoka font-bold text-candy-purple text-lg mb-4 flex items-center gap-2">
                      <FileText size={20} />
                      Required Documents (Bring these to your visit)
                    </h3>
                    <p className="text-sm text-gray-700 mb-3">
                      Ensuring your child's safety and records are up to date.
                    </p>
                    <ul className="space-y-3 font-nunito text-gray-700">
                      <li className="flex items-start gap-2">
                        <span className="text-candy-pink mt-1">📄</span>
                        <span>ID Copy of the Child</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-candy-pink mt-1">📄</span>
                        <span>ID Copy of Parent/Guardian</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-candy-pink mt-1">💉</span>
                        <span>Child's Clinic Card (Immunization record)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-candy-pink mt-1">📋</span>
                        <span>Guardian ID & personal details (if parents are away)</span>
                      </li>
                    </ul>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 mt-8">
                    <motion.button
                      type="button"
                      onClick={handlePrevStep}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 py-4 rounded-full border-2 border-candy-purple text-candy-purple font-fredoka font-bold text-lg flex items-center justify-center gap-2 hover:bg-candy-purple/5 transition-all"
                    >
                      <ArrowLeft size={20} />
                      Back
                    </motion.button>

                    <motion.button
                      type="submit"
                      disabled={!isStep2Complete || isSubmitting}
                      whileHover={{ scale: isStep2Complete && !isSubmitting ? 1.02 : 1 }}
                      whileTap={{ scale: isStep2Complete && !isSubmitting ? 0.98 : 1 }}
                      className={`flex-1 py-4 rounded-full font-fredoka font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                        isStep2Complete && !isSubmitting
                          ? 'bg-linear-to-r from-candy-purple to-candy-pink text-white shadow-lg hover:shadow-xl'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          Complete Application
                          <Check size={20} />
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Step 3: Success Celebration */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="text-center py-12"
              >
                {/* Success Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 10 }}
                  className="w-24 h-24 mx-auto mb-6 rounded-full bg-linear-to-br from-candy-purple to-candy-pink flex items-center justify-center"
                >
                  <Check className="text-white" size={48} strokeWidth={3} />
                </motion.div>

                {/* Success Message */}
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl md:text-5xl font-fredoka font-bold text-candy-purple mb-4"
                >
                  Application Sent! 🎉
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl font-nunito text-gray-600 mb-8"
                >
                  Check your email for the next steps.
                </motion.p>

                {/* Success Details Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-linear-to-br from-purple-50 to-pink-50 rounded-2xl p-6 mb-8 border-2 border-candy-purple/20"
                >
                  <p className="font-nunito text-gray-700 mb-4">
                    We've sent a confirmation email to:
                  </p>
                  <p className="font-fredoka font-bold text-candy-purple text-lg">
                    {parentData.email}
                  </p>
                  <p className="font-nunito text-gray-600 mt-4 text-sm">
                    Our admissions team will contact you within 24-48 hours.
                  </p>
                </motion.div>

                {/* Back to Home Button */}
                <Link href="/">
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-full bg-linear-to-r from-candy-purple to-candy-pink text-white font-fredoka font-bold text-lg flex items-center justify-center gap-2 mx-auto shadow-lg hover:shadow-xl transition-all"
                  >
                    <HomeIcon size={20} />
                    Back to Home
                  </motion.button>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default EnrollPage;
