import React from 'react'
import { motion } from 'framer-motion';
import { useScroll, useTransform } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Globe } from 'lucide-react';

const AboutPage = () => {
   const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  return (
    <>
      {/* hero section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#020617]">
        {/* --- BACKDROP: PARALLAX & GLASS --- */}
        <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center scale-110 opacity-40"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-transparent to-[#020617]" />
        </motion.div>

        {/* --- CONTENT LAYER --- */}
        <div className="relative z-10 max-w-[1400px] mx-auto px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-4 mb-8"
              >
                <div className="h-[2px] w-12 bg-[#F97316]" />
                <span className="text-[#F97316] text-xs font-black uppercase tracking-[0.6em]">
                  Excellence in Motion
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-7xl md:text-[10rem] font-black text-white leading-[0.8] tracking-tighter mb-10"
              >
                SHARAYU <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] via-[#FF9D5C] to-white/20">
                  GROUP.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-slate-400 text-xl md:text-2xl font-light max-w-2xl leading-relaxed mb-12"
              >
                A diversified powerhouse driving innovation in Vedic preservation,
                social equity, and sustainable growth. We don't just serve; we lead.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-6"
              >
                <button className="group relative px-10 py-5 bg-[#F97316] text-white font-black uppercase text-xs tracking-widest rounded-xl overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(249,115,22,0.4)]">
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Portfolios <ArrowRight size={16} />
                  </span>
                </button>
                <button className="px-10 py-5 border border-white/10 text-white font-black uppercase text-xs tracking-widest rounded-xl hover:bg-white/5 transition-all">
                  The Legacy
                </button>
              </motion.div>
            </div>

            {/* --- RIGHT SIDE STATS (The "Corporate" Touch) --- */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="lg:col-span-4 hidden lg:block"
            >
              <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/5 p-10 rounded-[3rem] space-y-12">
                <div>
                  <h4 className="text-[#F97316] text-4xl font-black mb-1">14+</h4>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Global Projects</p>
                </div>
                <div className="h-[1px] bg-white/5 w-full" />
                <div>
                  <h4 className="text-white text-4xl font-black mb-1">2026</h4>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Vision Milestone</p>
                </div>
                <div className="h-[1px] bg-white/5 w-full" />
                <div className="flex items-center gap-4 text-slate-300">
                  <ShieldCheck className="text-[#F97316]" />
                  <span className="text-xs font-bold uppercase tracking-widest">Certified Excellence</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* --- DECORATIVE FLOATING ELEMENTS --- */}
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#0F2D5C]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#F97316]/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Scroll Hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-30">
          <div className="w-1 h-12 bg-gradient-to-b from-[#F97316] to-transparent rounded-full mb-4" />
          <span className="text-[10px] text-white uppercase tracking-[0.5em] font-black">Scroll</span>
        </div>
      </section>

       <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-[#0F172A] overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#F97316]/10 rounded-full blur-[80px] md:blur-[140px] -translate-y-1/2 translate-x-1/3"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F97316]/10 border border-[#F97316]/20 text-[#F97316] text-[10px] md:text-[11px] font-black uppercase tracking-[0.3em] mb-6 md:mb-8">
              <Sparkles size={14} /> Established 2012 • The Legacy
            </div>
            <h1 className="text-5xl md:text-9xl font-black text-white mb-6 tracking-tighter uppercase leading-none">
              VISUAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#EAB308]">ARCHIVE.</span>
            </h1>
            <p className="text-slate-400 max-w-2xl text-lg md:text-xl font-light leading-relaxed border-l-2 border-[#F97316] pl-6">
              A chronicle of Sharayu Group's industrial evolution and socioeconomic impact.
            </p>
          </div>
        </div>
      </section>

    </>
  )
}

export default AboutPage









