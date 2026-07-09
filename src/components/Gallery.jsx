import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Heart, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import photosData from '../data/photosData';

const PhotoCard = ({ photo, index, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick(index)}
    >
      <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 shadow-xl transition-all duration-500 hover:shadow-[0_0_40px_rgba(244,63,94,0.2)] hover:border-rose-500/30 hover:-translate-y-2">
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={photo.src}
            alt={photo.alt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-4 md:p-6"
          >
            <div className="flex items-center gap-2 mb-2">
              <Heart size={16} className="text-rose-400 fill-rose-400" />
              <span className="text-rose-300 font-cairo text-sm">{photo.subtitle}</span>
            </div>
            <p className="font-tajawal text-white/90 text-sm md:text-base leading-relaxed line-clamp-3" dir="rtl">
              {photo.message}
            </p>
            <div className="flex items-center justify-center mt-3">
              <div className="flex items-center gap-2 text-white/60 text-xs font-tajawal">
                <ZoomIn size={14} />
                <span>اضغطي لقراءة الرسالة</span>
              </div>
            </div>
          </motion.div>

          {/* Corner decoration */}
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-8 h-8 rounded-full bg-rose-500/80 backdrop-blur-sm flex items-center justify-center">
              <Heart size={14} className="text-white fill-white" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Lightbox = ({ photo, index, onClose, onNext, onPrev, total }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" />
      
      {/* Content */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative z-10 w-full max-w-5xl max-h-[90vh] flex flex-col md:flex-row gap-6 md:gap-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-2 -right-2 md:top-0 md:-right-12 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 hover:scale-110"
        >
          <X size={20} />
        </button>

        {/* Image side */}
        <div className="flex-shrink-0 md:w-1/2 relative">
          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            <img
              src={photo.src}
              alt={photo.alt}
              className="w-full h-auto max-h-[50vh] md:max-h-[75vh] object-cover"
            />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10" />
          </div>

          {/* Navigation arrows */}
          <div className="flex items-center justify-between mt-4 px-2">
            <button
              onClick={onPrev}
              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-rose-500/30 transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="text-white/50 font-cairo text-sm">
              {index + 1} / {total}
            </span>
            <button
              onClick={onNext}
              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-rose-500/30 transition-all duration-300 hover:scale-110"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Message side */}
        <div className="md:w-1/2 flex flex-col justify-center">
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-500 to-purple-600 flex items-center justify-center">
                <Heart size={18} className="text-white fill-white" />
              </div>
              <div>
                <p className="font-cairo text-rose-300 font-bold text-sm" dir="rtl">{photo.subtitle}</p>
                <p className="text-white/40 text-xs font-tajawal" dir="rtl">رسالة خاصة ليكِ 💌</p>
              </div>
            </div>

            <p
              className="font-tajawal text-xl md:text-2xl text-white/90 leading-loose mb-6"
              dir="rtl"
            >
              {photo.message}
            </p>

            <div className="flex items-center gap-2 pt-4 border-t border-white/10">
              <Heart size={14} className="text-rose-400 fill-rose-400 animate-pulse" />
              <span className="text-white/40 text-sm font-tajawal" dir="rtl">من قلب خطيبك ❤️</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const galleryRef = useRef(null);

  const openLightbox = (index) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);
  const nextPhoto = () => setSelectedIndex((prev) => (prev + 1) % photosData.length);
  const prevPhoto = () => setSelectedIndex((prev) => (prev - 1 + photosData.length) % photosData.length);

  return (
    <section
      id="gallery"
      ref={galleryRef}
      className="relative py-20 md:py-32 px-4"
      style={{
        background: 'linear-gradient(180deg, #1a0a2e 0%, #0f0720 50%, #1a0a2e 100%)',
      }}
    >
      {/* Section header */}
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 mb-6">
            <Camera size={16} />
            <span className="font-cairo text-sm">ذكرياتنا الحلوة</span>
          </div>
          <h2 className="font-amiri text-3xl md:text-5xl font-bold text-white mb-4" dir="rtl">
            <span className="bg-gradient-to-r from-rose-300 to-purple-300 bg-clip-text text-transparent">
              لحظات من قلبي ليكِ
            </span>
          </h2>
          <p className="font-tajawal text-white/50 text-lg max-w-xl mx-auto" dir="rtl">
            كل صورة ليها حكاية… وكل حكاية فيها حبّ. اضغطي على أي صورة عشان تقري رسالتك 💕
          </p>
        </motion.div>
      </div>

      {/* Photo grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {photosData.map((photo, index) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            index={index}
            onClick={openLightbox}
          />
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <Lightbox
            photo={photosData[selectedIndex]}
            index={selectedIndex}
            onClose={closeLightbox}
            onNext={nextPhoto}
            onPrev={prevPhoto}
            total={photosData.length}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
