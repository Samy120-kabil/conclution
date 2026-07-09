import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Heart, Sparkles, ChevronDown, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

const FloatingElement = ({ children, delay = 0, duration = 6, className = '' }) => (
  <motion.div
    className={className}
    animate={{
      y: [-20, 20, -20],
      rotate: [-5, 5, -5],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: 'easeInOut',
    }}
  >
    {children}
  </motion.div>
);

const StarField = () => {
  const stars = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 5,
    duration: Math.random() * 3 + 2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
          }}
        />
      ))}
    </div>
  );
};

const Hero = ({ onExplore }) => {
  const [showContent, setShowContent] = useState(false);
  const [hasLaunched, setHasLaunched] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const launchCelebration = () => {
    if (hasLaunched) return;
    setHasLaunched(true);

    // Big confetti burst
    const duration = 4000;
    const end = Date.now() + duration;

    const colors = ['#f43f5e', '#a855f7', '#fbbf24', '#ec4899', '#8b5cf6', '#f97316'];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Center burst
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors,
      });
    }, 500);
  };

  const scrollToGallery = () => {
    launchCelebration();
    setTimeout(() => {
      onExplore?.();
    }, 1500);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 20%, #4a1942 40%, #6b2150 60%, #8b2252 80%, #2d1b4e 100%)',
      }}
    >
      {/* Animated gradient overlay */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 30% 20%, rgba(168, 85, 247, 0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(244, 63, 94, 0.15) 0%, transparent 60%)',
          }}
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <StarField />

      {/* Floating decorative elements */}
      <FloatingElement delay={0} className="absolute top-20 left-10 md:left-20 opacity-20">
        <GraduationCap size={60} className="text-gold-400" />
      </FloatingElement>
      <FloatingElement delay={1} className="absolute top-32 right-16 md:right-32 opacity-20">
        <Heart size={40} className="text-rose-400" />
      </FloatingElement>
      <FloatingElement delay={2} className="absolute bottom-32 left-20 opacity-20">
        <Sparkles size={50} className="text-purple-400" />
      </FloatingElement>
      <FloatingElement delay={3} className="absolute bottom-20 right-10 md:right-24 opacity-20">
        <PartyPopper size={45} className="text-gold-300" />
      </FloatingElement>
      <FloatingElement delay={1.5} className="absolute top-1/3 left-8 opacity-10">
        <Heart size={25} className="text-pink-400" />
      </FloatingElement>
      <FloatingElement delay={2.5} className="absolute top-1/4 right-12 opacity-10">
        <Sparkles size={30} className="text-yellow-300" />
      </FloatingElement>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <AnimatePresence>
          {showContent && (
            <>
              {/* Graduation cap icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
                className="mb-8"
              >
                <div className="inline-flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-rose-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10">
                  <GraduationCap size={56} className="text-gold-400 md:w-16 md:h-16" />
                </div>
              </motion.div>

              {/* Arabic congratulations text */}
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="font-amiri text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-relaxed"
                dir="rtl"
              >
                <span className="bg-gradient-to-r from-rose-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                  مبروك التخرج
                </span>
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="font-cairo text-3xl md:text-5xl lg:text-6xl font-bold mb-6"
                dir="rtl"
              >
                <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-gold-300 bg-clip-text text-transparent">
                  يا بسنت 💜
                </span>
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="font-tajawal text-lg md:text-xl text-white/70 mb-4 max-w-2xl mx-auto leading-relaxed"
                dir="rtl"
              >
                تعبتِ كتير… سهرتِ ليالي… واجتهدتِ أكتر من أي حد
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="font-tajawal text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed"
                dir="rtl"
              >
                والنهاردة وصلتِ… وده أقل حاجة تستاهليها يا أجمل خطيبة في الدنيا 🌹
              </motion.p>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.8 }}
              >
                <button
                  onClick={scrollToGallery}
                  className="group relative inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-rose-500 to-purple-600 text-white font-cairo font-bold text-lg rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(244,63,94,0.4)] hover:scale-105 active:scale-95"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-rose-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative flex items-center gap-3">
                    <Sparkles size={20} className="animate-pulse" />
                    <span dir="rtl">ابدأي الاحتفال 🎉</span>
                    <Sparkles size={20} className="animate-pulse" />
                  </span>
                </button>
              </motion.div>

              {/* Scroll indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
              >
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="cursor-pointer"
                  onClick={scrollToGallery}
                >
                  <ChevronDown size={32} className="text-white/40" />
                </motion.div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Hero;
