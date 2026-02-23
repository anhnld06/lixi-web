import { AnimatePresence, motion } from 'framer-motion';
import LandingPage from './components/LandingPage';
import GamePage from './components/GamePage';
import { useLixiGame } from './hooks/useLixiGame';
import { useBgm } from './hooks/useBgm';

// Inline SVG music note icon (avoids needing vite-plugin-svgr)
function MusicIcon({ className, style }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18.5149 1.12128C19.7772 0.805704 21 1.76042 21 3.06156V5.93846C21 6.85619 20.3754 7.65616 19.4851 7.87874L13 9.50001V18C13 20.7614 10.7614 23 8 23C5.23858 23 3 20.7614 3 18C3 15.2386 5.23858 13 8 13C9.12561 13 10.1643 13.372 11 13.9996V4.56156C11 3.64383 11.6246 2.84386 12.5149 2.62128L18.5149 1.12128ZM17.7575 3.31064C18.3886 3.15286 19 3.63022 19 4.28079V5.21923C19 5.6781 18.6877 6.07808 18.2425 6.18938L14.2425 7.18938C13.6114 7.34716 13 6.8698 13 6.21923V5.28079C13 4.82192 13.3123 4.42194 13.7575 4.31064L17.7575 3.31064ZM5.00786 18C5.00786 19.6525 6.34749 20.9921 8 20.9921C9.65251 20.9921 10.9921 19.6525 10.9921 18C10.9921 16.3475 9.65251 15.0079 8 15.0079C6.34749 15.0079 5.00786 16.3475 5.00786 18Z"
        fill="currentColor"
      />
    </svg>
  );
}

function LoadingScreen() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
      style={{
        background: 'radial-gradient(ellipse at center, #c0392b 0%, #8b0000 50%, #4a0000 100%)',
      }}
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        className="text-7xl mb-6"
      >
        🧧
      </motion.div>
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-yellow-200 text-lg"
      >
        Đang tải lì xì...
      </motion.p>
    </div>
  );
}

export default function App() {
  const game = useLixiGame();
  const bgm = useBgm('/audio/tet-dong-day.mp3');

  const handleStart = async (name) => {
    await bgm.start();
    await game.initGame(name);
  };

  if (game.loading) {
    return <LoadingScreen />;
  }

  return (
    <>
            {/* 🎵 Music toggle button — fixed bottom-left */}
            <button
        onClick={bgm.toggle}
        className="fixed bottom-4 left-4 z-50 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
        style={{
          background: 'rgba(0,0,0,0.3)',
          border: '1.5px solid rgba(255,215,0,0.4)',
          backdropFilter: 'blur(8px)',
        }}
        title={bgm.playing ? 'Tắt nhạc' : 'Bật nhạc'}
      >
        <div className="relative w-5 h-5">
          {/* Music note icon — spins when playing */}
          <MusicIcon
            className="w-5 h-5 transition-opacity duration-300"
            style={{
              color: '#ffd700',
              opacity: bgm.playing ? 1 : 0.4,
              animation: bgm.playing ? 'spin-music 3s linear infinite' : 'none',
            }}
          />
          {/* Diagonal slash when paused */}
          {!bgm.playing && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className="w-7 h-0.5 bg-red-500 rounded-full"
                style={{
                  transform: 'rotate(-45deg)',
                  boxShadow: '0 0 4px rgba(255,0,0,0.5)',
                }}
              />
            </div>
          )}
        </div>
      </button>

      <AnimatePresence mode="wait">
        {!game.username ? (
          <LandingPage key="landing" onStart={handleStart} />
        ) : (
          <GamePage key="game" game={game} />
        )}
      </AnimatePresence>
    </>
  );
}
