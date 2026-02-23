import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EnvelopeCard from './EnvelopeCard';
import PopupModal from './PopupModal';
import HistoryPanel from './HistoryPanel';
import ResultScreen from './ResultScreen';
import { FallingPetals, Fireworks, Lantern } from './Decorations';
import { TOTAL_ENVELOPES, MAX_OPENS } from '../utils/constants';
import { formatVND } from '../utils/helpers';

export default function GamePage({ game }) {
  const {
    playerId,
    username,
    rewardsMap,
    opened,
    history,
    canOpen,
    opensLeft,
    totalWon,
    opening,
    openEnvelope,
  } = game;

  const [modal, setModal] = useState({ isOpen: false, reward: null, greeting: '' });
  const [showResult, setShowResult] = useState(false);

  const handleOpenEnvelope = useCallback(
    async (index) => {
      if (!canOpen || opened.includes(index) || opening) return;

      // Play click sound
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.value = 800;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
      } catch (e) { /* ignore */ }

      const result = await openEnvelope(index);
      if (result) {
        // Delay modal to let flip animation play
        setTimeout(() => {
          setModal({ isOpen: true, reward: result.reward, greeting: result.greeting });
        }, 600);
      }
    },
    [canOpen, opened, opening, openEnvelope]
  );

  const closeModal = () => {
    setModal({ isOpen: false, reward: null, greeting: '' });
    // After closing the last popup, show result screen
    if (opened.length >= MAX_OPENS) {
      setTimeout(() => setShowResult(true), 300);
    }
  };

  // Collect the rewards from both opened envelopes
  const openedRewards = opened.map((idx) => rewardsMap?.[String(idx)]).filter((r) => r != null);
  const isFinished = opened.length >= MAX_OPENS;

  return (
    <div
      className="h-screen relative overflow-hidden flex flex-col"
      style={{
        background: 'radial-gradient(ellipse at top, #8b0000 0%, #4a0000 60%, #1a0000 100%)',
      }}
    >
      {/* Background effects */}
      <Fireworks />
      <FallingPetals />

      {/* Lanterns */}
      <div className="fixed top-0 left-4 z-10"><Lantern size={40} /></div>
      <div className="fixed top-0 right-4 z-10"><Lantern size={40} /></div>
      <div className="hidden md:block fixed top-0 left-[20%] z-10"><Lantern size={30} /></div>
      <div className="hidden md:block fixed top-0 right-[20%] z-10"><Lantern size={30} /></div>

      {/* 🎁 Gift box button — top-left, visible when finished */}
      {isFinished && !showResult && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
          onClick={() => setShowResult(true)}
          className="fixed top-3 left-14 z-30 cursor-pointer"
          title="Xem quà đã nhận"
        >
          <motion.div
            animate={{ y: [0, -4, 0], rotate: [0, -5, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #c0392b, #e74c3c)',
              border: '2px solid rgba(255,215,0,0.5)',
              boxShadow: '0 4px 15px rgba(255,215,0,0.3), 0 0 20px rgba(255,0,0,0.2)',
            }}
          >
            <span className="text-lg">🎁</span>
            <span className="text-yellow-300 text-xs font-bold hidden sm:inline">Quà của bạn</span>
          </motion.div>
        </motion.button>
      )}

      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 text-center pt-4 pb-2 px-4"
      >
        <h1
          className="text-3xl md:text-4xl font-bold text-yellow-300 drop-shadow-lg"
          style={{ fontFamily: "'Dancing Script', cursive", textShadow: '0 0 20px rgba(255,215,0,0.4)', paddingBottom: '10px' }}
        >
          Lì Xì Tết Bính Ngọ 🐴
        </h1>
        <div className="flex items-center justify-center gap-2 mt-2" style={{ paddingBottom: '10px' }}>
          <div className="h-px w-10 bg-gradient-to-r from-transparent to-yellow-400/40" />
          <p className="text-yellow-100/80 text-sm">
            Xin chào, <span className="text-yellow-300 font-semibold">{username}</span>!
          </p>
          <div className="h-px w-10 bg-gradient-to-l from-transparent to-yellow-400/40" />
        </div>

        {/* Status bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-3 mt-3 flex-wrap"
          style={{ paddingBottom: '20px' }}
        >
          <div
            className="px-3 py-1.5 rounded-full text-xs font-medium"
            style={{
              background: canOpen
                ? 'rgba(255,215,0,0.15)'
                : 'rgba(255,100,100,0.15)',
              border: `1px solid ${canOpen ? 'rgba(255,215,0,0.3)' : 'rgba(255,100,100,0.3)'}`,
              color: canOpen ? '#ffd700' : '#ff9999',
            }}
          >
            {canOpen
              ? (opening ? '⏳ Đang mở...' : `🎯 Còn ${opensLeft} lượt`)
              : '🔒 Đã hết lượt'}
          </div>
          {totalWon > 0 && (
            <div
              className="px-3 py-1.5 rounded-full text-xs font-medium"
              style={{
                background: 'rgba(255,215,0,0.15)',
                border: '1px solid rgba(255,215,0,0.3)',
                color: '#ffd700',
              }}
            >
              💰 Tổng: {formatVND(totalWon)}
            </div>
          )}
        </motion.div>
      </motion.header>

      {/* Envelope Grid */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-start px-3 py-2 overflow-hidden">
        <div className="w-full max-w-4xl">
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-5 gap-1.5 md:gap-2">
            {Array.from({ length: TOTAL_ENVELOPES }).map((_, i) => (
              <EnvelopeCard
                key={i}
                index={i}
                isOpened={opened.includes(i)}
                reward={opened.includes(i) && rewardsMap ? rewardsMap[String(i)] : null}
                canOpen={canOpen && !opening}
                onClick={handleOpenEnvelope}
              />
            ))}
          </div>
        </div>

        {/* "Mã đáo thành công" text below grid */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-3 text-center"
        >
          <p
            className="text-4xl md:text-5xl font-extrabold text-yellow-300/80"
            style={{
              fontFamily: "'Dancing Script', cursive",
              textShadow: '0 0 15px rgba(255,215,0,0.3), 0 2px 4px rgba(0,0,0,0.3)',
              paddingTop: '70px',
            }}
          >
            🐎🐎🐎 ^.^ 🐎🐎🐎
          </p>
        </motion.div>
      </main>

      {/* Popup Modal */}
      <PopupModal
        isOpen={modal.isOpen}
        onClose={closeModal}
        reward={modal.reward}
        greeting={modal.greeting}
        username={username}
      />

      {/* Result Screen — overlay, click outside to close */}
      <AnimatePresence>
        {showResult && openedRewards.length > 0 && (
          <ResultScreen
            rewards={openedRewards}
            username={username}
            onClose={() => setShowResult(false)}
          />
        )}
      </AnimatePresence>

      {/* History Panel — shared across all users */}
      <HistoryPanel
        history={history}
        totalWon={totalWon}
        currentPlayerId={playerId}
      />

      {/* Bottom ornament */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent z-30 pointer-events-none" />
    </div>
  );
}
