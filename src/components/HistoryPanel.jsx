import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatVND, formatReward, formatTime } from '../utils/helpers';

export default function HistoryPanel({ history, totalWon, currentPlayerId }) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (history.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsExpanded(!isExpanded)}
        className="ml-auto mb-2 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium shadow-lg cursor-pointer"
        style={{
          background: 'linear-gradient(135deg, #c0392b, #8b0000)',
          border: '1px solid rgba(255,215,0,0.4)',
          color: '#ffd700',
        }}
      >
        <span>📜</span>
        <span>Lịch sử chung ({history.length})</span>
        <motion.span
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          ▲
        </motion.span>
      </motion.button>

      {/* History panel */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: 20, height: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl overflow-hidden shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(139,0,0,0.95), rgba(74,0,0,0.95))',
              border: '1px solid rgba(255,215,0,0.3)',
              backdropFilter: 'blur(10px)',
              width: '320px',
            }}
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-yellow-400/20">
              <h3 className="text-yellow-300 font-bold text-sm">🧧 Lịch sử lì xì (tất cả)</h3>
              {totalWon > 0 && (
                <p className="text-yellow-200/60 text-xs mt-1">
                  Bạn đã nhận: <span className="text-yellow-300 font-bold">{formatVND(totalWon)}</span>
                </p>
              )}
            </div>

            {/* Scrollable list */}
            <div className="history-scroll max-h-72 overflow-y-auto p-2 space-y-2">
              {history.map((entry, idx) => {
                const isMe = entry.playerId === currentPlayerId;
                const isMoney = entry.amount > 0;
                const displayReward = isMoney
                  ? formatVND(entry.amount)
                  : (entry.rewardLabel || 'Quà đặc biệt 🎭');
                return (
                  <motion.div
                    key={entry.id || entry.timestamp}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{
                      background: isMe
                        ? 'rgba(255,215,0,0.15)'
                        : 'rgba(255,255,255,0.05)',
                      border: isMe
                        ? '1px solid rgba(255,215,0,0.25)'
                        : '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <div className="text-2xl">{isMoney ? (isMe ? '🧧' : '🎁') : '🎭'}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-yellow-300 font-bold text-sm truncate">
                          {entry.name}
                          {isMe && (
                            <span className="ml-1 text-xs text-yellow-400/60">(bạn)</span>
                          )}
                        </span>
                      </div>
                      <div className={`font-bold text-sm mt-0.5 truncate ${isMoney ? 'text-yellow-200' : 'text-pink-300'}`}>
                        {displayReward}
                      </div>
                      <div className="text-yellow-200/40 text-xs mt-0.5 truncate">
                        Phong bao #{entry.envelopeIndex + 1} • {formatTime(entry.timestamp)}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="px-4 py-2 border-t border-yellow-400/10 text-center">
              <p className="text-yellow-200/30 text-xs">
                🔴 Real-time • Cập nhật tự động
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
