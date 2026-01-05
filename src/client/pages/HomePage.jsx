import React from "react";
import { Autoplay, EffectFade, Pagination, Parallax } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { TypeAnimation } from 'react-type-animation';
import { ArrowRight, Heart, ShieldCheck, Users, Zap, History } from "lucide-react";
import { Camera, Plus, Maximize2, UserPlus } from 'lucide-react';
import { motion } from "framer-motion";
import { Link } from "react-router-dom";


// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import MissionVision from "../components/MissionVision";
import TrusteeSection from "../components/TrusteeSection";
import DonateSection from "../components/DonateSection";
import ImpactPillars from "../components/ImpactPillars";

// 1. Define your slides data here
const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80",
    title: "Empowering Lives",
    subtitle: "Join us in creating a sustainable future for underprivileged communities."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80",
    title: "Building Futures",
    subtitle: "Dedicated to providing education and healthcare where it's needed most."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80",
    title: "Spreading Hope",
    subtitle: "Your support helps us reach the most remote corners of our society."
  }
];
const images = [
  { id: 1, title: "Rural Education", category: "Mission", url: "https://img1.wsimg.com/isteam/ip/463a4e97-5767-4aef-9476-ed495174251f/rural%20village.jpeg", color: "border-[#F97316]" },
  { id: 2, title: "Clean Water", category: "Impact", url: "https://www.indiaisus.com/Document/Cause/23867a335a.jpg", color: "border-[#22C55E]" },
  { id: 3, title: "Medical Camp", category: "Service", url: "https://cdn.expresshealthcare.in/wp-content/uploads/2020/01/03174832/Medical-camp-750x409.jpg", color: "border-blue-500" },
  { id: 4, title: "Women Empowerment", category: "Growth", url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8PnuiwGPI7HZekcGgfUn68jXijk25maKRcA&s", color: "border-[#F97316]" },
  { id: 5, title: "Food Security", category: "Relief", url: "https://annamrita.org/wp-content/uploads/2023/02/Everything-you-need-to-know-about-the-functions-of-a-food-NGO.jpg", color: "border-[#22C55E]" },
];

export default function HomePage() {

  const textReveal = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const containerVariants = {
    visible: { transition: { staggerChildren: 0.15 } },
  };

  return (
    <>
      <section className="relative w-full bg-[#0F2D5C] mt-[70px] overflow-hidden">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination, Parallax]}
          effect="fade"
          parallax
          speed={1500}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true, dynamicBullets: true }}
          loop
          className="w-full"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative w-full h-[75vh] lg:h-[calc(100vh-100px)] flex items-center">

                {/* Image with Premium Overlay */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Modern Gradient Overlay: Deep Blue to Transparent */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0F2D5C]/95 via-[#0F2D5C]/50 to-transparent" />
                </div>

                {/* TEXT CONTENT */}
                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
                  <div className="max-w-3xl" data-swiper-parallax="-300">

                    {/* Badge using Logo Green */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/30 mb-8">
                      <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                      <span className="text-[#22C55E] text-xs font-bold uppercase tracking-[0.2em]">
                        Sharayu Foundation Impact
                      </span>
                    </div>

                    {/* TYPING EFFECT HEADLINE */}
                    <h2 className="text-3xl md:text-5xl lg:text-7xl font-black text-white leading-tight mb-8 whitespace-nowrap">
                      <TypeAnimation
                        sequence={[
                          'Empowering Lives', 2500,
                          'Building Futures', 2500,
                          'Spreading Hope', 2500,
                        ]}
                        wrapper="span"
                        speed={50}
                        repeat={Infinity}
                        className="inline-block mr-3" // Changed from block to inline-block with some margin
                      />
                      <span className="text-[#F97316] inline-block">Together.</span>
                    </h2>

                    <p className="text-slate-200 text-lg md:text-xl mb-12 max-w-xl leading-relaxed font-medium">
                      {slide.subtitle}
                    </p>

                    {/* CALL TO ACTION BUTTONS */}
                    <div className="flex flex-wrap gap-5">
                      {/* Primary Orange Button */}
                      <button className="px-10 py-4 bg-[#F97316] hover:bg-[#EA580C] text-white rounded-xl font-bold transition-all shadow-xl shadow-orange-500/30 flex items-center gap-3 group text-sm uppercase tracking-wider">
                        Get Involved
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </button>

                      {/* Secondary Glassmorphism Button */}
                      <button className="px-10 py-4 bg-white/5 backdrop-blur-md border border-white/20 hover:bg-white/10 text-white rounded-xl font-bold transition-all flex items-center gap-3 text-sm uppercase tracking-wider">
                        <Heart size={18} className="text-[#22C55E]" fill="#22C55E" />
                        Our Projects
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* CUSTOM SWIPER STYLES */}
        <style jsx="true" global="true">{`
        .swiper-pagination-bullet {
          background: white !important;
          opacity: 0.2;
          height: 8px !important;
          width: 8px !important;
          transition: all 0.4s ease;
        }
        .swiper-pagination-bullet-active {
          background: #F97316 !important; 
          opacity: 1;
          width: 35px !important;
          border-radius: 10px !important;
        }
        .type-cursor {
          color: #22C55E;
        }
      `}</style>
      </section>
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
      <MissionVision />
      <TrusteeSection />
      <ImpactPillars />
      {/* gallery */}
      <section className="relative py-20 lg:py-32 bg-[#FDFDFD] overflow-hidden">
        {/* THEME BACKGROUND ELEMENTS */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#0F2D5C]/[0.02] -skew-x-12 translate-x-20 hidden md:block" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          {/* MODERN SYMMETRICAL HEADER */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-16 lg:mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-3 mb-4 lg:mb-6">
                <div className="w-10 h-[2px] bg-[#F97316]" />
                <span className="text-[#F97316] font-black uppercase tracking-[0.4em] text-[10px]">Impact Tracker 2026</span>
              </div>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-[#0F2D5C] leading-none lg:leading-[0.9] tracking-tighter">
                Visualizing our <br />
                <span className="text-[#22C55E]">Grassroot Change.</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 lg:p-8 rounded-[2rem] lg:rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 max-w-sm"
            >
              <p className="text-slate-500 font-medium mb-6 text-sm lg:text-base leading-relaxed">
                Transparent reporting through visual evidence. Every image represents a verified milestone.
              </p>
              <Link to="/gallery" className="flex items-center gap-3 text-[#0F2D5C] font-black uppercase tracking-widest text-[10px] group">
                View Entire Archive <ArrowRight size={16} className="text-[#F97316] group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* BENTO GRID - Optimized for Mobile */}
          {/* Removed auto-rows-[300px] to allow natural content height on mobile */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 md:auto-rows-[300px]">

            {/* LARGE FEATURED ITEM */}
            <motion.div
              whileHover={{ y: -5 }}
              className="md:col-span-8 md:row-span-2 relative group overflow-hidden rounded-[2rem] lg:rounded-[3rem] border-2 md:border-4 border-white shadow-2xl h-[400px] md:h-auto"
            >
              <img src={images[0].url} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D5C] via-[#0F2D5C]/20 to-transparent p-6 lg:p-12 flex flex-col justify-end">
                <div className="flex flex-wrap items-center gap-3 lg:gap-4 mb-4">
                  <span className="px-3 py-1 bg-[#F97316] text-white text-[8px] lg:text-[10px] font-black uppercase rounded-full">Primary Mission</span>
                  <span className="text-white/60 text-[8px] lg:text-[10px] font-bold uppercase tracking-widest">Verified 2026</span>
                </div>
                <h3 className="text-white text-2xl md:text-4xl lg:text-5xl font-black tracking-tighter leading-tight">{images[0].title}</h3>
              </div>
            </motion.div>

            {/* SECONDARY ITEMS */}
            {images.slice(1).map((img) => (
              <motion.div
                key={img.id}
                whileHover={{ y: -5 }}
                className="md:col-span-4 h-[250px] md:h-auto relative group overflow-hidden rounded-[2rem] lg:rounded-[2.5rem] border-2 border-white shadow-lg"
              >
                <img src={img.url} className="w-full h-full object-cover md:grayscale group-hover:grayscale-0 transition-all duration-700" alt="" />
                {/* Overlay visible by default on mobile for context, hover on desktop */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D5C] via-[#0F2D5C]/40 to-transparent md:bg-[#0F2D5C]/60 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                  <div className={`hidden md:flex w-12 h-12 rounded-2xl bg-white items-center justify-center mb-4 ${img.color.replace('border', 'text')}`}>
                    <Maximize2 size={20} />
                  </div>
                  <h4 className="text-white font-black uppercase tracking-tighter text-lg lg:text-xl">{img.title}</h4>
                  <p className="text-white/70 text-[9px] lg:text-[10px] font-bold uppercase mt-2">{img.category}</p>
                </div>
              </motion.div>
            ))}

            {/* ACTION TILE */}
            <motion.div
              whileHover={{ scale: 0.98 }}
              className="md:col-span-4 md:row-span-1 bg-[#F97316] rounded-[2rem] lg:rounded-[2.5rem] p-8 flex flex-col justify-between items-start text-white overflow-hidden relative min-h-[200px]"
            >
              <Zap className="absolute -right-4 -bottom-4 w-24 lg:w-32 h-24 lg:h-32 text-white/10 rotate-12" />
              <Heart size={28} className="relative z-10" />
              <div className="relative z-10">
                <h4 className="text-xl lg:text-2xl font-black leading-tight mb-4">Support our next <br className="hidden md:block" />Visual Journey.</h4>
                <button className="px-6 py-3 bg-white text-[#F97316] rounded-xl font-black uppercase text-[9px] tracking-widest active:scale-95 transition-transform">Donate Now</button>
              </div>
            </motion.div>

          </div>

          {/* BOTTOM NAVIGATION REELS - Horizontal Scroll on Mobile */}
          <div className="mt-12 lg:mt-20 flex overflow-x-auto pb-4 md:pb-0 md:flex-wrap items-center md:justify-center gap-3 lg:gap-6 no-scrollbar">
            {['Education', 'Health', 'Environment', 'Disaster Relief'].map((tab) => (
              <button key={tab} className="whitespace-nowrap px-6 lg:px-8 py-2.5 lg:py-3 rounded-full border border-slate-200 text-[#0F2D5C] font-black text-[9px] lg:text-[10px] uppercase tracking-widest hover:bg-[#0F2D5C] hover:text-white transition-all">
                {tab}
              </button>
            ))}
          </div>

        </div>
      </section>
      {/* Donation section */}
      <DonateSection />
      {/* contact section */}
      <section className="bg-[#F8FAFC] py-32 px-6 relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F97316]/5 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-6xl mx-auto relative"
        >
          {/* MAIN CARD */}
          <div className="relative bg-[#0F2D5C] rounded-[4rem] p-12 md:p-24 overflow-hidden shadow-[0_50px_100px_-20px_rgba(15,45,92,0.3)]">

            {/* Animated Glowing Corner */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#F97316]/20 to-transparent blur-[60px]" />

            <div className="relative z-10 flex flex-col items-center text-center">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-[#F97316] text-[10px] font-black uppercase tracking-[0.3em] mb-10"
              >
                <Users size={14} /> The Global Community
              </motion.div>

              {/* Heading */}
              <h2 className="text-4xl md:text-7xl font-black text-white mb-8 leading-[0.9] tracking-tighter">
                Join the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#FF9D5C]">
                  Shivayantra Sangha.
                </span>
              </h2>

              {/* Description */}
              <p className="text-white/60 mb-14 max-w-2xl mx-auto font-medium text-lg md:text-xl leading-relaxed">
                We are seeking dedicated volunteers and soulful professionals
                to help expand our ripples of impact across the globe.
              </p>

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <Link to="/user/auth">
                  <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: '#F97316' }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-4 bg-white text-[#0F2D5C] px-12 py-6 rounded-3xl font-black uppercase text-[11px] tracking-[0.2em] transition-all shadow-2xl shadow-orange-500/10"
                  >
                    <UserPlus size={18} />
                    Become a Member
                  </motion.button>
                </Link>

                <Link to="/about" className="group flex items-center gap-3 text-white/50 hover:text-[#F97316] transition-colors py-4">
                  <span className="font-black uppercase text-[10px] tracking-widest">Explore our mission</span>
                  <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Abstract Floating Shapes */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, 0]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 w-40 h-40 border-4 border-white/5 rounded-full"
            />
          </div>
        </motion.div>
      </section>

    </>

  );
}










