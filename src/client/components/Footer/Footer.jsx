import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube,
  ArrowUpRight, Heart, Sparkles, Send, ShieldCheck, Zap, Globe, ExternalLink
} from 'lucide-react';

export default function PremiumFooter() {
  const currentYear = new Date().getFullYear();

  const links = {
    navigation: [
      { name: "Our Story", path: "/about" },
      { name: "Ashram Team", path: "/team" },
      { name: "Certifications", path: "/certifications" },
      { name: "Photo Gallery", path: "/gallery" },
    ],
    seva: [
      { name: "Gau Seva", path: "/projects" },
      { name: "Narmada Parikrama", path: "/projects" },
      { name: "Vedic Pathshala", path: "/projects" },
      { name: "Annadaan Seva", path: "/projects" },
    ]
  };

  return (
    <footer className="bg-[#030712] text-white pt-20 pb-10 overflow-hidden relative">
      {/* --- THEMES & ORBS --- */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#F97316]/50 to-transparent opacity-20" />
      <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-[#0F2D5C]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-[-5%] w-[500px] h-[500px] bg-[#F97316]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">

        {/* --- SECTION 1: THE MONUMENTAL NEWSLETTER --- */}
        <div className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="w-10 h-[1px] bg-[#F97316]" />
                <span className="text-[#F97316] text-[10px] font-black uppercase tracking-[0.5em]">Global Connection</span>
              </motion.div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">
                Stay in the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] via-[#FF9D5C] to-[#F97316]">Flow of Grace.</span>
              </h2>
            </div>

            <div className="relative">
              <form className="relative flex items-center group">
                <input
                  type="email"
                  placeholder="Enter your email for spiritual updates..."
                  className="w-full bg-white/[0.03] border-b-2 border-white/10 py-6 pr-20 text-xl font-light focus:outline-none focus:border-[#F97316] transition-all placeholder:text-white/20"
                />
                <button className="absolute right-0 bottom-4 w-14 h-14 bg-[#F97316] rounded-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-[0_0_30px_rgba(249,115,22,0.4)]">
                  <Send size={24} className="text-white -rotate-12" />
                </button>
              </form>
              <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest mt-4">Join 5,000+ seekers in our monthly Sangha newsletter</p>
            </div>
          </div>
        </div>

        {/* --- SECTION 2: THE KNOWLEDGE GRID --- */}

        {/* --- GRID SECTION WITH GLOWING & MOVING ANIMATIONS --- */}
        <div className="relative overflow-hidden group/grid">

          {/* 1. Moving Border Beam (Top Line) */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5 overflow-hidden">
            <motion.div
              animate={{
                x: ["-100%", "100%"],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-[40%] h-full bg-gradient-to-r from-transparent via-[#F97316] to-transparent shadow-[0_0_15px_#F97316]"
            />
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-16 lg:gap-x-12 mb-32 pt-20 relative"
          >
            {/* Brand Identity */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="lg:col-span-4"
            >
              {/* --- LOGO GROUP START --- */}
              <div className="flex items-center gap-4 mb-10 group">
                {/* Image with White Background */}
                <div className="bg-white p-3 rounded-2xl shadow-lg shadow-orange-900/5 border border-slate-100 transition-transform group-hover:scale-105 duration-500">
                  <img
                    src="/footer-logo.png"
                    className="h-12 w-auto object-contain"
                    alt="Sharayu Logo"
                  />
                </div>

                {/* Brand Name Text */}
                <div className="flex flex-col">
                  <h2 className="text-2xl font-black tracking-tighter text-white uppercase leading-none">
                    SHARAYU <span className="text-[#F97316]">GROUP</span>
                  </h2>
                  <p className="text-[8px] font-black uppercase tracking-[0.4em] text-slate-500 mt-1">
                    Industry & Heritage
                  </p>
                </div>
              </div>
              {/* --- LOGO GROUP END --- */}

              <p className="text-slate-400 text-lg leading-relaxed mb-10 pr-10">
                Preserving ancient Vedic wisdom while pioneering modern social impact. Located on the sacred banks of Maa Narmada.
              </p>

              <div className="flex gap-3">
                {[Facebook, Instagram, Youtube, Twitter].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ y: -5, backgroundColor: '#F97316', borderColor: '#F97316' }}
                    className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/50 hover:text-white transition-all border border-white/10"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Links: Sanctuary */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="lg:col-span-2"
            >
              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/40 mb-10">Sanctuary</h4>
              <ul className="space-y-6">
                {links.navigation.map(item => (
                  <li key={item.name}>
                    <Link to={item.path} className="text-slate-500 hover:text-[#F97316] font-bold text-sm transition-colors tracking-wide flex items-center gap-2 group">
                      <div className="w-0 h-[2px] bg-[#F97316] group-hover:w-4 transition-all duration-300" />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Links: Initiatives */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="lg:col-span-2"
            >
              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/40 mb-10">Initiatives</h4>
              <ul className="space-y-6">
                {links.seva.map(item => (
                  <li key={item.name}>
                    <Link to={item.path} className="text-slate-500 hover:text-[#F97316] font-bold text-sm transition-colors tracking-wide block relative group">
                      {item.name}
                      <span className="absolute bottom-[-2px] left-0 w-0 h-[1px] bg-[#F97316] group-hover:w-full transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Portal with Floating Glow Animation */}
            <motion.div
              variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }}
              className="lg:col-span-4 bg-[#0F2D5C]/20 p-8 rounded-[2.5rem] border border-white/5 relative group overflow-hidden"
            >
              {/* 2. Sub-Animation: Moving Light Sweep inside card */}
              <motion.div
                animate={{
                  top: ["-100%", "200%"],
                  left: ["-100%", "200%"]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                className="absolute w-[200px] h-[200px] bg-white/[0.03] rotate-45 pointer-events-none"
              />

              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                <Globe size={40} className="text-[#F97316] animate-spin-slow" />
              </div>

              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#F97316] mb-8">Direct Contact</h4>

              <div className="space-y-6 relative z-10">
                <div className="flex items-start gap-4">
                  <MapPin className="text-[#F97316] shrink-0" size={20} />
                  <p className="text-sm text-slate-300 font-medium leading-relaxed">Sitapur Road Rajghar Lakhimpur kheri</p>
                </div>

                <a href="tel:+919598923118" className="flex items-center gap-4 group/contact">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-500 group-hover/contact:text-[#F97316] group-hover/contact:bg-[#F97316]/10 transition-all">
                    <Phone size={18} />
                  </div>
                  <p className="text-lg font-black tracking-tighter transition-colors group-hover/contact:text-white">+91 7238893234</p>
                </a>

                <a href="mailto:contact@shivayantra.org" className="flex items-center gap-4 group/mail">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-500 group-hover/mail:text-[#F97316] group-hover/mail:bg-[#F97316]/10 transition-all">
                    <Mail size={18} />
                  </div>
                  <p className="text-sm font-bold border-b border-transparent group-hover/mail:border-[#F97316] transition-all">manojtomar98@gmail.com</p>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* --- SECTION 3: THE TRUST BAR --- */}
        <div className="pt-12 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} />
              <span className="text-[9px] font-black uppercase tracking-widest">80G Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap size={16} />
              <span className="text-[9px] font-black uppercase tracking-widest">12A Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <ExternalLink size={16} />
              <span className="text-[9px] font-black uppercase tracking-widest">Niti Aayog Darpan</span>
            </div>
          </div>

          <div className="flex flex-col items-center lg:items-end">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 mb-2">
              © {currentYear} Shivayantra Foundation
            </p>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              Created with <Heart size={14} className="text-[#F97316] fill-[#F97316] animate-pulse" /> for Humanity
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}} />
    </footer>
  );
}