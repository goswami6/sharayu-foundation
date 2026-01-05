import React from 'react'
import HeroSection from '../components/HeroSection'
import { ArrowRight, Heart, ShieldCheck, Users, Zap, History } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MissionVision from '../components/MissionVision';
import TrusteeSovereign from '../components/TrusteeSection';

const AboutPage = () => {
   const textReveal = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const containerVariants = {
    visible: { transition: { staggerChildren: 0.15 } },
  };
  return (
    <>
      <HeroSection
        badge="Established 2012 • The Legacy"
        title="SHARAYU"
        highlightText="GROUP."
        subtitle="Harmonizing ancient Vedic traditions with 21st-century industrial excellence."
        bgImage="https://sharayugroup.com/wp-content/uploads/2020/12/Health-Camp-1.jpg"
      />
      {/*  // our story */}
      <section className="relative bg-white py-24 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

            {/* LEFT: DIAGONAL IMAGE COMPOSITION */}
            <div className="lg:col-span-5 relative h-[500px] md:h-[650px]">
              {/* Background Image (Top Right) */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="absolute top-0 right-0 w-4/5 h-[70%] rounded-3xl overflow-hidden shadow-2xl z-0"
              >
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1974&auto=format&fit=crop"
                  alt="Corporate Excellence"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </motion.div>

              {/* Foreground Image (Bottom Left) */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="absolute bottom-0 left-0 w-4/5 h-[70%] rounded-3xl overflow-hidden shadow-2xl z-10 border-[10px] border-white"
              >
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop"
                  alt="Innovation Culture"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D5C]/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-3xl font-black italic">1993</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold">The Journey Began</p>
                </div>
              </motion.div>

              {/* Decorative Element */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#F97316]/10 rounded-full blur-3xl -z-10" />
            </div>

            {/* RIGHT: CONTENT AREA */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              <motion.div variants={textReveal} className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#22C55E]/10 text-[#22C55E] text-[10px] font-bold uppercase tracking-widest mb-6">
                <History size={14} /> Established 1993
              </motion.div>

              <motion.h2 variants={textReveal} className="text-4xl md:text-5xl font-black text-[#0F2D5C] leading-tight mb-8">
                A Legacy of Success & <br />
                <span className="text-[#F97316]">Synergetic Growth</span>
              </motion.h2>

              <motion.p variants={textReveal} className="text-slate-600 text-lg leading-relaxed mb-10 text-justify">
                The journey of **Sharayu Group of Companies** is a story of impressive success.
                Dedicated to establishing a synergetic relation among social, economic, and
                environmental dimensions, we show unswerving loyalty to our customers,
                employees, and society at large. With two decades of responsible practice,
                we have grown into an integrated player across Logistics, Automobile
                Dealerships, Agriculture, and Real Estate.
              </motion.p>

              {/* CORE BELIEFS GRID */}
              <motion.div variants={textReveal} className="grid grid-cols-2 gap-8 mb-12">
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 bg-[#0F2D5C] text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/20">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0F2D5C] text-sm uppercase tracking-wider">Ethics & Integrity</h4>
                    <p className="text-xs text-slate-500 mt-1">Our core foundation for every business transaction.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 bg-[#22C55E] text-white rounded-xl flex items-center justify-center shadow-lg shadow-green-900/20">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0F2D5C] text-sm uppercase tracking-wider">3,000+ Team</h4>
                    <p className="text-xs text-slate-500 mt-1">Extraordinary support of our dedicated workforce.</p>
                  </div>
                </div>
              </motion.div>

              {/* BUTTON GROUP */}
              <motion.div variants={textReveal} className="flex flex-wrap gap-6 items-center">
                <Link to="/about" className="px-10 py-4 bg-[#0F2D5C] text-white font-bold text-xs uppercase tracking-widest rounded-full hover:bg-[#F97316] transition-all duration-300 flex items-center gap-2 group shadow-xl shadow-blue-900/10">
                  Explore Our History
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-[2px] bg-[#F97316]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#0F2D5C]">Innovation Driven</span>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>
      {/* vision & mission */}
      <MissionVision />
      <TrusteeSovereign />
        <section className="py-40 text-center relative overflow-hidden bg-[#F8FAFC]">
             {/* Dynamic Background Elements */}
                <div className="absolute top-0 left-0 w-full h-[2px] overflow-hidden pointer-events-none z-20">
                  <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{
                      background: 'linear-gradient(90deg, transparent 0%, #F97316 50%, transparent 100%)',
                      width: '50%',
                      height: '100%',
                      boxShadow: '0 0 20px rgba(249, 115, 22, 0.6)',
                    }}
                  />
                </div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="relative z-10"
        >

          <h2 className="text-5xl md:text-8xl font-black mb-10 tracking-tighter">
            Join the <span className="text-[#F97316]">Revolution.</span>
          </h2>
          <p className="text-slate-400 mb-12 max-w-xl mx-auto text-lg uppercase tracking-widest font-black">
            Experience the Sharayu Standard of Service.
          </p>
          <button className="px-12 py-6 bg-[#F97316] rounded-2xl font-black uppercase tracking-widest text-xs shadow-[0_0_40px_rgba(249,115,22,0.3)] hover:scale-105 transition-all">
            Contact the Group
          </button>
        </motion.div>
        
        {/* Animated Background Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25vw] font-black text-white/[0.01] pointer-events-none select-none">
          SHARAYU
        </div>
      </section>

    </>
  )
}

export default AboutPage