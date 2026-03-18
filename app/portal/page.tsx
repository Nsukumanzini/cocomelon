'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Loader2, Sparkles } from 'lucide-react';

export default function ParentPortalPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(false);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    setSuccess(true);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-teal-50">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Left Visual Side */}
          <div className="hidden md:flex relative rounded-3xl bg-candy-purple text-white p-10 overflow-hidden shadow-2xl">
            <div className="relative z-10 flex flex-col justify-center">
              <h1 className="text-4xl font-fredoka font-bold mb-4">Welcome Back, Super Parent!</h1>
              <p className="font-nunito text-white/90">Access your child's updates, events, and messages in one friendly place.</p>

              {/* Mascot */}
              <motion.div
                aria-hidden
                initial={{ y: 0, rotate: 0 }}
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-10 self-center"
              >
                <div className="relative">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                    className="absolute -top-6 -left-6 text-3xl"
                  >
                    ✨
                  </motion.div>
                  <div className="text-7xl select-none">🧸</div>
                </div>
              </motion.div>
            </div>

            {/* Decorative blobs */}
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute bottom-0 right-20 w-64 h-64 rounded-full bg-candy-pink/20 blur-3xl" />
          </div>

          {/* Right Form Side */}
          <div className="rounded-3xl bg-white p-8 md:p-12 shadow-2xl">
            <h2 className="text-3xl font-fredoka font-bold text-candy-purple mb-6">Parent Portal Login</h2>
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email */}
              <div>
                <label className="block font-fredoka font-semibold text-candy-purple mb-2">Parent Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border-2 border-gray-300 px-4 py-3 font-nunito text-gray-900 outline-none transition-all focus:border-candy-pink focus:ring-2 focus:ring-candy-pink"
                />
              </div>

              {/* Password with show/hide */}
              <div>
                <label className="block font-fredoka font-semibold text-candy-purple mb-2">Secret Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full rounded-2xl border-2 border-gray-300 px-4 py-3 pr-12 font-nunito text-gray-900 outline-none transition-all focus:border-candy-pink focus:ring-2 focus:ring-candy-pink"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-candy-purple hover:bg-candy-purple/10"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="peer sr-only"
                  />
                  <span
                    className="inline-flex h-6 w-10 items-center rounded-full border-2 border-candy-pink bg-white p-0.5 transition-colors peer-checked:bg-candy-pink"
                  >
                    <span className="h-4 w-4 rounded-full bg-candy-pink transition-transform peer-checked:translate-x-4" />
                  </span>
                  <span className="font-nunito text-gray-700">Remember Me</span>
                </label>
                <div className="flex gap-4">
                  <a href="#" className="font-nunito text-candy-teal hover:underline">Forgot Password?</a>
                  <a href="#" className="font-nunito text-candy-teal hover:underline">Need an Account? Contact the Office</a>
                </div>
              </div>

              {/* Login Button */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className={`flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 font-fredoka text-lg font-bold text-white transition-all ${
                  success
                    ? 'bg-green-500'
                    : 'bg-linear-to-r from-candy-purple to-candy-pink hover:shadow-xl'
                }`}
              >
                {loading ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="inline-flex"
                    >
                      <Loader2 className="h-5 w-5" />
                    </motion.span>
                    Signing In...
                  </>
                ) : success ? (
                  <>Welcome! 🎉</>
                ) : (
                  <>Enter Portal</>
                )}
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
