'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Check, Copy, ExternalLink, Heart, MessageCircle, Clock, Sunrise } from 'lucide-react';
import confetti from 'canvas-confetti';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    childAge: '',
    phone: '',
    message: '',
  });

  const [focused, setFocused] = useState({
    name: false,
    childAge: false,
    phone: false,
    message: false,
  });

  const [emailCopied, setEmailCopied] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [shakePhone, setShakePhone] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const MAX_MESSAGE_LENGTH = 500;
  const messageCharCount = formData.message.length;

  const contactInfo = {
    phone: '082 836 7285',
    phone2: '062 205 5170',
    email: 'hello@cocomelon.academy',
    address: 'Next to SASSA, Eglington, Hluvukani, 1363, South Africa',
    mapLink: 'https://maps.google.com/?q=Hluvukani,Mpumalanga,South+Africa',
    whatsapp: 'https://wa.me/27828367285',
  };

  const officeHours = [
    { day: 'Monday - Friday', hours: '06:00 AM - 16:00 PM' },
    { day: 'Saturday', hours: 'Closed' },
    { day: 'Sunday', hours: 'Closed' },
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFocus = (field: keyof typeof focused) => {
    setFocused({ ...focused, [field]: true });
  };

  const handleBlur = (field: keyof typeof focused) => {
    if (!formData[field]) {
      setFocused({ ...focused, [field]: false });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate phone number
    if (!formData.phone.trim()) {
      setShakePhone(true);
      setTimeout(() => setShakePhone(false), 500);
      return;
    }

    setSubmitState('sending');

    // Simulate API call
    setTimeout(() => {
      setSubmitState('sent');
      
      // Fire celebratory confetti
      try {
        const rect = buttonRef.current?.getBoundingClientRect();
        const origin = rect
          ? {
              x: (rect.left + rect.width / 2) / window.innerWidth,
              y: (rect.top + rect.height / 2) / window.innerHeight,
            }
          : { y: 0.6 };

        const colors = ['#A855F7', '#F472B6', '#14B8A6'];

        confetti({ particleCount: 100, spread: 70, origin, colors, startVelocity: 45 });
        confetti({ particleCount: 50, spread: 100, origin, colors, startVelocity: 30, scalar: 1.2 });
        confetti({ particleCount: 80, spread: 50, origin, colors, startVelocity: 35, scalar: 0.8 });
      } catch {
        // Silently fail if confetti doesn't work
      }

      setTimeout(() => {
        setSubmitState('idle');
        setFormData({ name: '', childAge: '', phone: '', message: '' });
        setFocused({ name: false, childAge: false, phone: false, message: false });
      }, 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="relative overflow-hidden bg-linear-to-br from-candy-purple/10 to-candy-teal/10 py-20">
        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-fredoka text-6xl font-bold text-candy-purple md:text-7xl"
          >
            Say Hello! 🎈
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-4 text-xl text-gray-700 font-nunito"
          >
            Have a question? We&apos;d love to hear from you.
          </motion.p>
        </div>
      </div>

      {/* Main Contact Section - Bento Grid + Form */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Left Column - Contact Bento Cards */}
            <div className="space-y-6">
              {/* Phone Card - Pulsing */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-3xl bg-candy-pink/10 p-8 shadow-lg border-2 border-candy-pink/20 w-full"
              >
                <div className="flex items-center gap-4 mb-4">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="rounded-full bg-candy-pink p-4"
                  >
                    <Phone className="h-8 w-8 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="font-fredoka text-2xl font-bold text-gray-900">
                      Call Us
                    </h3>
                    <p className="flex items-center gap-2 text-sm text-gray-600">
                      <Sunrise className="h-4 w-4 text-candy-pink" />
                      Mon-Fri, 06:00 AM - 16:00 PM
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="block font-fredoka text-2xl font-bold text-candy-pink hover:text-pink-600 transition-colors"
                  >
                    {contactInfo.phone}
                  </a>
                  <a
                    href={`tel:${contactInfo.phone2}`}
                    className="block font-fredoka text-2xl font-bold text-candy-pink hover:text-pink-600 transition-colors"
                  >
                    {contactInfo.phone2}
                  </a>
                </div>
              </motion.div>

              {/* Email Card - Copy to Clipboard */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="rounded-3xl bg-candy-teal/10 p-8 shadow-lg border-2 border-candy-teal/20"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="rounded-full bg-candy-teal p-4">
                    <Mail className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-fredoka text-2xl font-bold text-gray-900">
                      Email Us
                    </h3>
                    <p className="text-sm text-gray-600">We reply within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="flex-1 font-fredoka text-2xl font-bold text-candy-teal hover:text-teal-600 transition-colors break-all"
                  >
                    {contactInfo.email}
                  </a>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleCopyEmail}
                    className="flex items-center gap-2 rounded-full bg-candy-teal px-4 py-2 text-white font-fredoka font-semibold text-sm hover:bg-teal-600 transition-colors"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-4 w-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.div>

              {/* Address Card - Google Maps Link */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="rounded-3xl bg-candy-purple/10 p-8 shadow-lg border-2 border-candy-purple/20"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="rounded-full bg-candy-purple p-4">
                    <MapPin className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-fredoka text-2xl font-bold text-gray-900">
                      Visit Us
                    </h3>
                    <p className="text-sm text-gray-600">Come see our facilities</p>
                  </div>
                </div>
                <p className="font-nunito text-lg text-gray-700 mb-3">
                  {contactInfo.address}
                </p>
                <p className="font-nunito text-sm text-candy-purple font-semibold mb-4">
                  📍 We are located right next to the SASSA offices in Eglington.
                </p>
                <motion.a
                  href={contactInfo.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 rounded-full bg-candy-purple px-6 py-3 text-white font-fredoka font-semibold hover:bg-purple-600 transition-colors"
                >
                  <ExternalLink className="h-5 w-5" />
                  Open in Google Maps
                </motion.a>
              </motion.div>

              {/* Office Hours Card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="rounded-3xl bg-candy-yellow/10 p-8 shadow-lg border-2 border-candy-yellow/20 w-full"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="rounded-full bg-candy-yellow p-4">
                    <Clock className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-fredoka text-2xl font-bold text-gray-900">
                      Office Hours
                    </h3>
                    <p className="text-sm text-gray-600">When we're here to help</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {officeHours.map((schedule, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0"
                    >
                      <span className="font-nunito font-semibold text-gray-700">
                        {schedule.day}
                      </span>
                      <span className="font-fredoka font-bold text-candy-purple">
                        {schedule.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Friendly Form with Floating Labels */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="rounded-3xl bg-linear-to-br from-purple-50 to-teal-50 p-10 shadow-2xl"
            >
              <h3 className="mb-8 font-fredoka text-3xl font-bold text-candy-purple">
                Send Us a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field - Floating Label */}
                <FloatingInput
                  name="name"
                  label="Your Name"
                  value={formData.name}
                  focused={focused.name}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('name')}
                  onBlur={() => handleBlur('name')}
                  required
                />

                {/* Child's Age Field - Floating Label */}
                <FloatingInput
                  name="childAge"
                  label="Child's Age"
                  value={formData.childAge}
                  focused={focused.childAge}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('childAge')}
                  onBlur={() => handleBlur('childAge')}
                  placeholder="e.g., 3 years old"
                />

                {/* Phone Number Field - Floating Label with Shake */}
                <motion.div
                  animate={shakePhone ? { x: [-10, 10, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <FloatingInput
                    name="phone"
                    label="Phone Number"
                    value={formData.phone}
                    focused={focused.phone}
                    onChange={handleInputChange}
                    onFocus={() => handleFocus('phone')}
                    onBlur={() => handleBlur('phone')}
                    type="tel"
                    required
                  />
                  {shakePhone && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 text-sm text-red-600 font-nunito font-semibold"
                    >
                      ⚠️ Phone number is required
                    </motion.p>
                  )}
                </motion.div>

                {/* Message Field - Floating Label with Character Count */}
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    onFocus={() => handleFocus('message')}
                    onBlur={() => handleBlur('message')}
                    maxLength={MAX_MESSAGE_LENGTH}
                    rows={5}
                    className="peer w-full rounded-2xl border-2 border-gray-300 bg-white px-4 pt-6 pb-2 font-nunito text-gray-900 outline-none transition-all focus:border-candy-pink focus:ring-2 focus:ring-candy-pink"
                    required
                  />
                  <label
                    className={`absolute left-4 font-fredoka font-semibold text-gray-500 transition-all pointer-events-none ${
                      focused.message || formData.message
                        ? 'top-2 text-xs text-candy-pink'
                        : 'top-4 text-base'
                    }`}
                  >
                    Your Message *
                  </label>
                  <div className="absolute bottom-3 right-4 text-sm font-nunito text-gray-500">
                    {messageCharCount}/{MAX_MESSAGE_LENGTH}
                  </div>
                </div>

                {/* Submit Button with State Changes */}
                <motion.button
                  ref={buttonRef}
                  type="submit"
                  disabled={submitState !== 'idle'}
                  whileHover={submitState === 'idle' ? { scale: 1.05 } : {}}
                  whileTap={submitState === 'idle' ? { scale: 0.95 } : {}}
                  className={`w-full rounded-full py-4 font-fredoka text-lg font-bold text-white shadow-lg transition-all ${
                    submitState === 'idle'
                      ? 'bg-linear-to-r from-candy-purple to-candy-pink hover:shadow-xl'
                      : submitState === 'sending'
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-green-500'
                  }`}
                >
                  {submitState === 'idle' && (
                    <span className="flex items-center justify-center gap-2">
                      <Send className="h-5 w-5" />
                      Send Message
                    </span>
                  )}
                  {submitState === 'sending' && <span>Sending...</span>}
                  {submitState === 'sent' && (
                    <span className="flex items-center justify-center gap-2">
                      <Check className="h-5 w-5" />
                      Message Sent! ✨
                    </span>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section - Framed Picture Style */}
      <section className="bg-linear-to-b from-white to-purple-50 py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-gray-100 p-4 shadow-2xl"
          >
            <div className="relative h-96 overflow-hidden rounded-2xl border-8 border-white shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
              {/* Google Maps Embed */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14533.845362929842!2d31.2!3d-25.45!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ee862dc3d6b5f6b%3A0x7c0f7b6b7b6b7b6b!2sHluvukani%2C%20Mpumalanga!5e0!3m2!1sen!2sza!4v1234567890123!5m2!1sen!2sza"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cocomelon Dyondzo Academy Location"
              />

              {/* Map Info Overlay */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-2xl bg-white px-8 py-4 shadow-xl">
                <p className="font-fredoka text-lg font-bold text-candy-purple text-center">
                  📍 Cocomelon Dyondzo Academy
                </p>
                <p className="text-sm text-gray-600 text-center">
                  Next to SASSA, Eglington, Hluvukani
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={contactInfo.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 rounded-full bg-candy-teal p-5 shadow-2xl hover:shadow-[0_0_30px_rgba(20,184,166,0.6)] transition-all"
      >
        <MessageCircle className="h-8 w-8 text-white" fill="white" />
      </motion.a>
    </div>
  );
};

// Floating Input Component
const FloatingInput = ({
  name,
  label,
  value,
  focused,
  onChange,
  onFocus,
  onBlur,
  type = 'text',
  placeholder = '',
  required = false,
}: {
  name: string;
  label: string;
  value: string;
  focused: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus: () => void;
  onBlur: () => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) => (
  <div className="relative">
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      onFocus={onFocus}
      onBlur={onBlur}
      placeholder={placeholder}
      className="peer w-full rounded-2xl border-2 border-gray-300 bg-white px-4 pt-6 pb-2 font-nunito text-gray-900 outline-none transition-all focus:border-candy-pink focus:ring-2 focus:ring-candy-pink"
      required={required}
    />
    <label
      className={`absolute left-4 font-fredoka font-semibold text-gray-500 transition-all pointer-events-none ${
        focused || value
          ? 'top-2 text-xs text-candy-pink'
          : 'top-4 text-base'
      }`}
    >
      {label} {required && '*'}
    </label>
  </div>
);

export default ContactPage;
