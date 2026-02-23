import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { formatReward, isMoneyReward } from '../utils/helpers';
import REWARD_IMAGES from '../utils/rewardImages';

export default function PopupModal({ isOpen, onClose, reward, greeting, username }) {
  const isMoney = reward != null && isMoneyReward(reward);
  const rewardImage = reward != null ? REWARD_IMAGES[reward] : null;

  useEffect(() => {
    if (!isOpen) return;

    // Fire confetti from both sides
    const duration = 2000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#ff0000', '#ffd700', '#ff6347', '#ff4500'],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#ff0000', '#ffd700', '#ff6347', '#ff4500'],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();

    // Play sound
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

      const playTone = (freq, start, dur) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.value = freq;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime + start);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + start + dur);
        osc.start(audioCtx.currentTime + start);
        osc.stop(audioCtx.currentTime + start + dur);
      };

      // Same chime sound for all
      playTone(523.25, 0, 0.3);
      playTone(659.25, 0.15, 0.3);
      playTone(783.99, 0.3, 0.4);
      playTone(1046.5, 0.5, 0.6);
    } catch (e) {
      // Audio not supported
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal - same style for all */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #c0392b 0%, #8b0000 100%)',
              border: '3px solid rgba(255,215,0,0.5)',
            }}
          >
            {/* Gold header accent */}
            <div className="h-1.5 bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300" />

            <div className="p-6 text-center">
              {/* Animated icon */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, -10, 10, 0] }}
                transition={{ duration: 1, ease: 'easeInOut' }}
                className="text-5xl mb-3"
              >
                🧧
              </motion.div>

              <h2
                className="text-2xl md:text-3xl font-bold text-yellow-300 mb-2"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                Chúc Mừng!
              </h2>

              <p className="text-yellow-100/80 text-sm mb-4">{username}</p>

              {/* Reward with Image */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                className="rounded-2xl py-3 px-4 mb-4 shadow-lg"
                style={{
                  background: 'linear-gradient(to right, #f6d365, #fda085)',
                  boxShadow: '0 4px 15px rgba(253,160,133,0.3)',
                }}
              >
                <p className="text-red-900 text-xs font-medium mb-1 uppercase tracking-wider">
                  Bạn nhận được
                </p>
                <p className="font-extrabold mb-2 text-red-900 text-2xl md:text-3xl">
                  {reward != null ? formatReward(reward) : ''}
                </p>

                {/* Image */}
                {rewardImage && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex justify-center mt-2"
                  >
                    <img
                      src={rewardImage}
                      alt={reward}
                      className="h-24 md:h-28 object-contain rounded-lg shadow-md"
                    />
                  </motion.div>
                )}
              </motion.div>

              {/* Greeting */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-yellow-100 text-sm leading-relaxed mb-4 italic"
              >
                "{greeting}"
              </motion.p>

              {/* Close button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-yellow-400/20 border border-yellow-400/50 text-yellow-300 font-medium hover:bg-yellow-400/30 transition-colors cursor-pointer text-sm"
              >
                Đóng ✨
              </motion.button>
            </div>

            {/* Bottom accent */}
            <div className="h-1.5 bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
