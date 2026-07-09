import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import LoveSection from './components/LoveSection';
import Footer from './components/Footer';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 50%, #4a1942 100%)',
      }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Graduation cap */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="text-6xl mb-8"
      >
        🎓
      </motion.div>

      {/* Loading text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-cairo text-xl text-white/80 mb-6"
        dir="rtl"
      >
        بنجهز المفاجأة يا بسنت... 💜
      </motion.p>

      {/* Progress bar */}
      <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #f43f5e, #a855f7, #fbbf24)',
            width: `${Math.min(progress, 100)}%`,
          }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Floating hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-lg"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-20px',
            }}
            animate={{
              y: [0, -(window.innerHeight + 40)],
              x: [0, (Math.random() - 0.5) * 100],
              opacity: [1, 0],
              rotate: [0, Math.random() * 360],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: 'easeOut',
            }}
          >
            {['💜', '🌸', '✨', '💕', '🎓', '🌹'][i % 6]}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const galleryRef = useRef(null);

  const handleExplore = () => {
    const gallerySection = document.getElementById('gallery');
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLoadingComplete = () => {
    setIsLoading(false);

    // Entry confetti burst
    setTimeout(() => {
      const colors = ['#f43f5e', '#a855f7', '#fbbf24', '#ec4899', '#8b5cf6'];
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors,
      });
    }, 600);
  };

  return (
    <div className="min-h-screen" style={{ background: '#0f0720' }}>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loading" onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Hero onExplore={handleExplore} />
          <Gallery ref={galleryRef} />
          <LoveSection />
          <Footer />
        </motion.div>
      )}
    </div>
  );
}

export default App;
