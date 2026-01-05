import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const HeroSection = ({ 
  badge = "Sharayu Group", 
  title = "Building", 
  highlightText = "Legacy.", 
  subtitle = "", 
  bgImage = "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069",
  sideText = "SHARAYU STANDARD"
}) => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <section className="relative min-h-[90vh] md:h-screen flex items-center justify-center overflow-hidden bg-[#030712] pt-20 md:pt-30">
      
      {/* --- BACKGROUND LAYER --- */}
      <motion.div style={{ opacity, scale }} className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center md:bg-fixed"
          style={{ backgroundImage: `url('${bgImage}')` }}
        />
        {/* Navy/Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2D5C]/80 via-[#030712]/95 to-[#030712]"></div>
      </motion.div>

      {/* --- CONTENT LAYER --- */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center">
        
        {/* Badge - Scaled for mobile */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 md:gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[#F97316] text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.5em] mb-8 md:mb-12 backdrop-blur-xl"
        >
          <Sparkles size={12} className="animate-pulse" />
          {badge}
        </motion.div>

        {/* Dynamic Title - Heavily optimized for small screens */}
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] font-black leading-[0.9] md:leading-[0.85] tracking-tighter mb-6 md:mb-10 text-white"
        >
          {title} <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] via-[#FF9D5C] to-white/20 pb-2">
            {highlightText}
          </span>
        </motion.h1>

        {/* Subtitle - Adjusted sizing and width */}
        {subtitle && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-slate-400 max-w-xs sm:max-w-xl md:max-w-2xl mx-auto text-base md:text-xl lg:text-2xl font-light leading-relaxed tracking-wide mb-8 md:mb-12 px-4"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {/* Side Branding Text - Stays hidden on small screens */}
      <div className="hidden xl:block absolute right-10 top-1/2 -translate-y-1/2 rotate-90">
        <span className="text-[11px] text-[#F97316] font-black uppercase tracking-[1.5em] opacity-20 whitespace-nowrap">
          {sideText}
        </span>
      </div>

      {/* Decorative Blur Orbs - Reduced size for mobile to prevent overflow */}
      <div className="absolute top-0 right-0 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-[#F97316]/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-[#0F2D5C]/20 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
    </section>
  );
};

export default HeroSection;