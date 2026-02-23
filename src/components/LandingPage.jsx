import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HorseDecoration, Lantern } from './Decorations';

export default function LandingPage({ onStart }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Vui lòng nhập tên của bạn!');
      return;
    }
    if (trimmed.length > 30) {
      setError('Tên không được quá 30 ký tự!');
      return;
    }
    setSubmitting(true);
    try {
      await onStart(trimmed);
    } catch (err) {
      setError('Có lỗi xảy ra, vui lòng thử lại!');
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center, #c0392b 0%, #8b0000 50%, #4a0000 100%)',
      }}
    >
      {/* Decorative lanterns */}
      <div className="absolute top-0 left-8">
        <Lantern size={50} />
      </div>
      <div className="absolute top-0 right-8">
        <Lantern size={50} />
      </div>
      <div className="absolute top-0 left-1/4">
        <Lantern size={40} />
      </div>
      <div className="absolute top-0 right-1/4">
        <Lantern size={40} />
      </div>

      {/* Top ornamental border */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-60" />

      {/* Gold sparkles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="absolute animate-twinkle"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        >
          <div className="w-1.5 h-1.5 bg-yellow-300 rounded-full shadow-lg shadow-yellow-400/50" />
        </div>
      ))}

      {/* Horse decoration */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 0.15 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute bottom-10 left-5 w-40 h-40 md:w-56 md:h-56"
      >
        <HorseDecoration />
      </motion.div>

      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 0.15 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute bottom-10 right-5 w-40 h-40 md:w-56 md:h-56 scale-x-[-1]"
      >
        <HorseDecoration />
      </motion.div>

      {/* Main content */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-20 text-center px-6 max-w-lg mx-auto"
      >
        {/* Title */}
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
        >
          <h1
            className="text-5xl md:text-7xl font-bold text-yellow-300 mb-2 drop-shadow-lg"
            style={{ fontFamily: "'Dancing Script', cursive", textShadow: '0 0 30px rgba(255,215,0,0.5)' }}
          >
            Lì Xì Tết
          </h1>
          <div className="text-yellow-200/80 text-xl md:text-2xl mb-1 tracking-widest">
            ✨ Bính Ngọ ✨
          </div>
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-yellow-400/60" />
            <span className="text-yellow-400 text-2xl">🐴</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-yellow-400/60" />
          </div>
        </motion.div>

        {/* Envelope icon */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-7xl mb-6"
        >
          🧧
        </motion.div>

        <p className="text-yellow-100/90 text-lg mb-8 leading-relaxed">
          Chào mừng năm mới!<br />
          Hãy nhập tên để nhận lì xì may mắn 🎊
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(''); }}
              placeholder="Nhập tên của bạn..."
              className="w-full px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border-2 border-yellow-400/40 text-white text-center text-lg placeholder-yellow-200/40 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30 transition-all duration-300"
              autoFocus
              maxLength={30}
              style={{ marginBottom: '5px' }}
            />
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-yellow-200 text-sm mt-2"
                >
                  ⚠️ {error}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={submitting}
            style={{ marginBottom: '5px' }}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-red-900 font-bold text-lg tracking-wide shadow-lg shadow-yellow-500/30 hover:shadow-yellow-500/50 transition-all duration-300 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
          >
            {submitting ? '⏳ Đang chuẩn bị...' : '🧧 Nhận Lì Xì'}
          </motion.button>
        </form>

        {/* Decorative text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.5 }}
          className="text-yellow-200/50 text-xs mt-8 tracking-wider"
        >
          Mỗi người được mở tối đa 2 phong bao
        </motion.p>
      </motion.div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 80" className="w-full" preserveAspectRatio="none">
          <path
            d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z"
            fill="rgba(255,215,0,0.1)"
          />
        </svg>
      </div>
    </motion.div>
  );
}

