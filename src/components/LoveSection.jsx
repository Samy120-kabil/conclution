import { motion } from 'framer-motion';
import { Heart, Star, Sparkles, Quote } from 'lucide-react';

const LoveSection = () => {
  return (
    <section
      className="relative py-20 md:py-32 px-4 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #1a0a2e 0%, #2d1b4e 50%, #4a1942 100%)',
      }}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          >
            <Heart
              size={Math.random() * 15 + 8}
              className="text-rose-500/20 fill-rose-500/10"
            />
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Quote card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-xl rounded-3xl p-8 md:p-14 border border-white/10 shadow-2xl">
            {/* Quote icon */}
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-500/20 to-purple-500/20 flex items-center justify-center border border-white/10">
                <Quote size={28} className="text-rose-300" />
              </div>
            </div>

            {/* Main quote */}
            <p
              className="font-amiri text-2xl md:text-3xl lg:text-4xl text-white/90 text-center leading-loose mb-8"
              dir="rtl"
            >
              يا بسنت، أنتِ مش بس خطيبتي…
              <br />
              أنتِ الإنسانة اللي خلّتني أؤمن إن الدنيا فيها حاجات حلوة.
              <br />
              <span className="text-rose-300">
                فخور بيكِ النهاردة وكل يوم.
              </span>
            </p>

            {/* Divider */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-rose-500/30" />
              <Heart size={16} className="text-rose-400 fill-rose-400 animate-pulse" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-rose-500/30" />
            </div>

            {/* Sub text */}
            <p
              className="font-tajawal text-lg text-white/50 text-center leading-relaxed"
              dir="rtl"
            >
              ربنا يخليكِ ليا ويكمّلنا على خير 🤲
              <br />
              بحبك أوي يا بسنت 💜
            </p>

            {/* Decorative corners */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-rose-500/20 rounded-tl-lg" />
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-rose-500/20 rounded-tr-lg" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-rose-500/20 rounded-bl-lg" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-rose-500/20 rounded-br-lg" />
          </div>
        </motion.div>

        {/* Stats / Fun section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-3 gap-4 mt-12"
        >
          {[
            { icon: Star, label: 'نجمة حياتي', value: '⭐' },
            { icon: Heart, label: 'حبيبتي', value: '❤️' },
            { icon: Sparkles, label: 'فخري', value: '✨' },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/10 text-center hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              <span className="text-3xl md:text-4xl block mb-2">{item.value}</span>
              <p className="font-cairo text-white/60 text-sm" dir="rtl">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LoveSection;
