import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { formatReward } from '../utils/helpers';
import REWARD_IMAGES from '../utils/rewardImages';
import { FallingPetals, Fireworks } from './Decorations';

export default function ResultScreen({ rewards, username, onClose }) {
  // Fire big confetti on mount
  useEffect(() => {
    const duration = 4000;
    const end = Date.now() + duration;

    const colors = ['#ff0000', '#ffd700', '#ff6347', '#ff4500', '#ff69b4', '#00ff00'];

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 80,
        origin: { x: 0, y: 0.6 },
        colors,
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 80,
        origin: { x: 1, y: 0.6 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();

    // Celebration sound
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const playTone = (freq, start, dur) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.value = freq;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime + start);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + start + dur);
        osc.start(audioCtx.currentTime + start);
        osc.stop(audioCtx.currentTime + start + dur);
      };
      playTone(523.25, 0, 0.2);
      playTone(659.25, 0.15, 0.2);
      playTone(783.99, 0.3, 0.2);
      playTone(1046.5, 0.45, 0.3);
      playTone(1318.5, 0.65, 0.4);
    } catch (e) { /* ignore */ }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 backdrop-blur-sm"
        style={{ background: 'radial-gradient(ellipse at top, rgba(139,0,0,0.95) 0%, rgba(74,0,0,0.97) 60%, rgba(26,0,0,0.98) 100%)' }}
      />

      {/* Background effects */}
      <Fireworks />
      <FallingPetals />

      {/* Main card — click stops propagation */}
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.5, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 150, damping: 18 }}
        className="relative z-20 w-full max-w-md mx-4 rounded-3xl overflow-hidden shadow-2xl"
        style={{
          border: '3px solid rgba(255,215,0,0.5)',
        }}
      >
        {/* ========== TOP SECTION — Festive header ========== */}
        <div
          className="relative px-6 pt-8 pb-6 text-center"
          style={{
            background: 'linear-gradient(180deg, #2d8a4e 0%, #1e6b3a 40%, #155a2e 100%)',
          }}
        >
          {/* Decorative stars / sparkles */}
          <div className="absolute top-3 left-6 text-yellow-300 text-lg animate-pulse">✦</div>
          <div className="absolute top-5 right-8 text-yellow-300 text-sm animate-pulse" style={{ animationDelay: '0.5s' }}>⭐</div>
          <div className="absolute top-3 right-20 text-orange-400 text-xs animate-pulse" style={{ animationDelay: '1s' }}>✧</div>

          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <p
              className="text-yellow-300 text-sm font-bold tracking-widest mb-1"
              style={{ textShadow: '0 0 10px rgba(255,215,0,0.5)' }}
            >
              Cưỡi 🐴 đạp gió
            </p>
            <h1
              className="text-4xl md:text-5xl font-extrabold"
              style={{
                fontFamily: "'Dancing Script', cursive",
                background: 'linear-gradient(to bottom, #ffd700 0%, #ff8c00 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
              }}
            >
              Hốt Trọn Tài Lộc 
            </h1>
          </motion.div>

          {/* Floating coins decoration */}
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-2 top-1/2 text-2xl"
          >
            🪙
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [0, -15, 15, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute -right-1 top-1/3 text-xl"
          >
            💰
          </motion.div>
        </div>

        {/* ========== MIDDLE SECTION — Reward images ========== */}
        <div
          className="px-6 py-6"
          style={{
            background: 'linear-gradient(180deg, #f5f0e8 0%, #e8e0d0 100%)',
          }}
        >
          <div className="flex items-center justify-center gap-4">
            {rewards.map((reward, idx) => {
              const img = REWARD_IMAGES[reward];
              return (
                <motion.div
                  key={idx}
                  initial={{ scale: 0, rotateY: 180 }}
                  animate={{ scale: 1, rotateY: 0 }}
                  transition={{ delay: 0.4 + idx * 0.3, type: 'spring', stiffness: 150 }}
                  className="flex-1 flex flex-col items-center"
                >
                  {/* Reward image card */}
                  <div
                    className="w-full rounded-xl overflow-hidden shadow-lg border-2 border-yellow-400/50 bg-white p-2"
                  >
                    {img ? (
                      <img
                        src={img}
                        alt={formatReward(reward)}
                        className="w-full h-28 md:h-36 object-contain"
                      />
                    ) : (
                      <div className="w-full h-28 md:h-36 flex items-center justify-center bg-gradient-to-br from-red-100 to-yellow-100 rounded-lg">
                        <span className="text-4xl">🧧</span>
                      </div>
                    )}
                  </div>
                  {/* Reward label */}
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + idx * 0.2 }}
                    className="mt-2 text-red-800 font-bold text-sm md:text-base text-center leading-tight"
                  >
                    {formatReward(reward)}
                  </motion.p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ========== BOTTOM SECTION — Greeting + branding ========== */}
        <div
          className="px-6 pt-5 pb-6 text-center"
          style={{
            background: 'linear-gradient(180deg, #c0392b 0%, #a93226 50%, #8b0000 100%)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            <h2
              className="text-xl md:text-2xl font-extrabold text-yellow-300 mb-1"
              style={{
                fontFamily: "'Dancing Script', cursive",
                textShadow: '0 0 15px rgba(255,215,0,0.4)',
                paddingTop: '10px',
              }}
            >
              Chúc Mừng Năm Mới 2026
            </h2>
          </motion.div>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 my-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-yellow-400/40" />
            <span className="text-yellow-300 text-lg">🐴</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-yellow-400/40" />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-yellow-100/70 text-xs mb-3"
          >
            Xin chào, <span className="text-yellow-300 font-semibold">{username}</span> — Cảm ơn bạn đã tham gia!
          </motion.p>

          {/* Logo / Brand */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8 }}
            className="inline-block px-4 py-1.5 rounded-full"
            style={{
              background: 'rgba(145, 33, 33, 0.1)',
              border: '1px solid rgba(255,215,0,0.2)',
            }}
          >
            <span className="text-yellow-300 text-xs font-bold tracking-wider">
              🧧 LÌ XÌ TẾT BÍNH NGỌ
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* Hint to close */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="relative z-20 mt-4 text-yellow-200/50 text-xs text-center cursor-pointer"
        onClick={onClose}
      >
      </motion.p>
    </motion.div>
  );
}

