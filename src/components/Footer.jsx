import { motion } from 'framer-motion';
import { Heart, GraduationCap } from 'lucide-react';

const Footer = () => {
  return (
    <footer
      className="relative py-12 px-4"
      style={{
        background: 'linear-gradient(180deg, #4a1942 0%, #1a0a2e 100%)',
      }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Logo / Icon */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <GraduationCap size={24} className="text-gold-400" />
            <span className="font-amiri text-xl text-white/80" dir="rtl">
              بسنت ٢٠٢٦
            </span>
            <Heart size={16} className="text-rose-400 fill-rose-400" />
          </div>

          {/* Divider */}
          <div className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6" />

          {/* Footer text */}
          <p className="font-tajawal text-white/40 text-sm mb-2" dir="rtl">
            اتعمل بكل حب ❤️ عشان أغلى إنسانة
          </p>
          <p className="font-cairo text-white/30 text-xs" dir="rtl">
            مبروك التخرج يا بسنت — ٢٠٢٦ 🎓
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
