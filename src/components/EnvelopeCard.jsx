import { useState } from 'react';
import { motion } from 'framer-motion';
import { formatReward } from '../utils/helpers';

export default function EnvelopeCard({ index, isOpened, reward, canOpen, onClick }) {
  const [isHovering, setIsHovering] = useState(false);

  const handleClick = () => {
    if (isOpened || !canOpen) return;
    onClick(index);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 0.5, delay: index * 0.04, type: 'spring', stiffness: 120 }}
      className="envelope-container aspect-[5/6]"
    >
      <div
        className={`envelope-inner w-full h-full relative ${isOpened ? 'flipped' : ''}`}
        onClick={handleClick}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* Front — closed envelope */}
        <motion.div
          className={`envelope-front absolute inset-0 rounded-xl flex flex-col items-center justify-center cursor-pointer select-none
            ${!isOpened && canOpen ? 'animate-envelope-glow' : ''}
            ${!canOpen && !isOpened ? 'opacity-50 cursor-not-allowed' : ''}`}
          style={{
            background: isOpened
              ? 'transparent'
              : 'linear-gradient(145deg, #e74c3c 0%, #c0392b 40%, #8b0000 100%)',
            border: isOpened ? 'none' : '2px solid rgba(255,215,0,0.4)',
            boxShadow: isOpened
              ? 'none'
              : isHovering && canOpen
                ? '0 6px 20px rgba(255,215,0,0.4), 0 0 40px rgba(255,215,0,0.15)'
                : '0 3px 10px rgba(0,0,0,0.3)',
          }}
          whileHover={!isOpened && canOpen ? { scale: 1.06, y: -3 } : {}}
          whileTap={!isOpened && canOpen ? { scale: 0.95 } : {}}
        >
          {/* Gold circle */}
          <div
            className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-0.5"
            style={{
              background: 'radial-gradient(circle, #ffd700 0%, #daa520 70%, #b8860b 100%)',
              boxShadow: '0 0 10px rgba(255,215,0,0.4)',
            }}
          >
            <span className="text-red-900 font-bold text-base md:text-lg">福</span>
          </div>
          {/* Envelope number */}
          <div className="text-yellow-300/70 text-[9px] mt-0.5 font-medium">
            #{index + 1}
          </div>
          {/* Hover hint */}
          {isHovering && canOpen && !isOpened && (
            <motion.div
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-1 text-yellow-200 text-[9px] font-medium"
            >
              Bấm để mở
            </motion.div>
          )}
        </motion.div>

        {/* Back — opened envelope */}
        <div
          className="envelope-back absolute inset-0 rounded-xl flex flex-col items-center justify-center p-1"
          style={{
            background: 'linear-gradient(145deg, #ffd700 0%, #ffaa00 40%, #daa520 100%)',
            border: '2px solid rgba(139,0,0,0.3)',
            boxShadow: '0 3px 12px rgba(255,215,0,0.3)',
          }}
        >
          <div className="text-lg mb-0.5">🧧</div>
          <div className="font-bold text-center leading-tight px-1 text-red-900 text-[10px] md:text-[11px]">
            {reward != null ? formatReward(reward) : ''}
          </div>
          <div className="text-red-800/60 text-[8px] mt-0.5">#{index + 1}</div>
        </div>
      </div>
    </motion.div>
  );
}
