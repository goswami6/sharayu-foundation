import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Heart, TreePine, MapPin, CheckCircle2, Star, Target, Sparkles, ArrowRight, Zap, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';

const AchievementPage = () => {
  const stats = [
    { id: 1, label: "Lives Impacted", value: "50k+", icon: <Users size={28} />, color: "text-[#F97316]", bg: "bg-[#F97316]/5" },
    { id: 2, label: "Trees Planted", value: "10k+", icon: <TreePine size={28} />, color: "text-[#22C55E]", bg: "bg-[#22C55E]/5" },
    { id: 3, label: "Meals Served", value: "200k+", icon: <Heart size={28} />, color: "text-red-500", bg: "bg-red-50" },
    { id: 4, label: "Sectors Covered", value: "06+", icon: <Globe size={28} />, color: "text-[#0F2D5C]", bg: "bg-[#0F2D5C]/5" },
  ];

  const milestones = [
    {
      year: "2023",
      title: "National Excellence Award",
      desc: "Recognized for industrial innovation and sustainable development along the sacred Narmada belt.",
      icon: <Trophy className="text-[#F97316]" />,
      accent: "#F97316"
    },
    {
      year: "2021",
      title: "Clean River Initiative",
      desc: "Successfully restored 15km of riverbank, implementing modern waste management systems.",
      icon: <Zap className="text-[#22C55E]" />,
      accent: "#22C55E"
    },
    {
      year: "2018",
      title: "Foundation of Legacy",
      desc: "Expanded from a regional operation to a global community of over 500 dedicated experts.",
      icon: <Star className="text-[#0F2D5C]" />,
      accent: "#0F2D5C"
    }
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-[#0F2D5C] selection:text-white">
      
      {/* --- HERO SECTION --- */}
      <HeroSection 
        badge="Trust • Growth • Action"
        title="BEYOND"
        highlightText="LIMITS."
        subtitle="Harnessing Energy, Growth, and Authority to build a legacy that transcends generations."
        bgImage="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070"
        sideText="ACHIEVEMENTS 2026"
      />

      <div className="max-w-7xl mx-auto px-6 py-24">
        
        {/* --- MULTI-COLOR IMPACT STATS --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {stats.map((stat) => (
            <motion.div 
              key={stat.id} 
              whileHover={{ y: -10 }}
              className={`p-10 rounded-[2.5rem] ${stat.bg} border border-transparent hover:border-slate-200 transition-all group relative overflow-hidden`}
            >
              <div className={`${stat.color} mb-6 group-hover:scale-110 transition-transform duration-500`}>
                {stat.icon}
              </div>
              <h3 className="text-5xl font-black text-[#0F1727] mb-2 tracking-tighter">{stat.value}</h3>
              <p className="text-slate-500 font-black uppercase tracking-[0.2em] text-[10px]">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* --- BRANDED BENTO GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32">
          {/* Growth & Impact (Green) */}
          <motion.div 
            className="lg:col-span-2 relative overflow-hidden rounded-[3.5rem] bg-[#F8FAFC] border border-[#22C55E]/20 p-12 md:p-16 group"
          >
            <div className="relative z-10">
              <div className="inline-block px-4 py-1 rounded-full bg-[#22C55E]/10 text-[#22C55E] text-[10px] font-black uppercase tracking-widest mb-6">Impact & Growth</div>
              <h2 className="text-4xl md:text-6xl font-black text-[#0F2D5C] mb-6 tracking-tighter leading-none">The 10k Green <br/>Cover Mission</h2>
              <p className="text-slate-600 text-lg mb-8 max-w-md font-medium">Restoring ecological balance through structured reforestation. A testament to our commitment to Mother Earth.</p>
              <div className="flex items-center gap-6">
                 <div className="h-px w-12 bg-[#22C55E]"></div>
                 <span className="text-sm font-black text-[#22C55E] uppercase tracking-widest">Active across 50+ Villages</span>
              </div>
            </div>
            <TreePine className="absolute -bottom-10 -right-10 text-[#22C55E]/5 w-96 h-96 group-hover:rotate-6 transition-transform duration-1000" />
          </motion.div>

          {/* Energy & Action (Orange) */}
          <motion.div 
            className="rounded-[3.5rem] bg-[#F97316] p-12 flex flex-col justify-between text-white relative overflow-hidden shadow-2xl shadow-[#F97316]/20"
          >
            <Trophy size={48} className="mb-8 text-white/40" />
            <div className="relative z-10">
              <h3 className="text-3xl font-black mb-4 leading-tight tracking-tighter uppercase">National <br/> Excellence</h3>
              <p className="text-white/90 font-medium text-lg">Awarded for the highest standard of ethical operations in 2024.</p>
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>
          </motion.div>
        </div>

        {/* --- THE TRIPLE-COLOR TIMELINE --- */}
        <div className="max-w-4xl mx-auto py-20">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-[#0F2D5C] tracking-tighter uppercase">The Journey.</h2>
          </div>
          
          <div className="relative border-l-2 border-slate-100 ml-4 md:ml-0 md:left-1/2">
            {milestones.map((item, index) => (
              <motion.div key={index} className="mb-20 relative">
                {/* Dynamic Color Circle */}
                <div 
                  className="absolute -left-[11px] top-0 w-5 h-5 rounded-full border-4 border-white shadow-lg" 
                  style={{ backgroundColor: item.accent }}
                />
                
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 md:text-right md:-translate-x-full' : 'md:pl-16 md:translate-x-0'} pl-10`}>
                  <span className="font-black text-4xl mb-2 block tracking-tighter" style={{ color: item.accent }}>{item.year}</span>
                  <h4 className="text-2xl font-black text-[#0F2D5C] tracking-tight uppercase mb-4">{item.title}</h4>
                  <p className="text-slate-500 text-lg leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- AUTHORITY CTA (Blue) --- */}
        <motion.div 
          className="mt-20 p-12 md:p-24 rounded-[4rem] bg-[#0F2D5C] text-center relative overflow-hidden group shadow-2xl shadow-[#0F2D5C]/30"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#22C55E]/10 to-[#F97316]/10 opacity-100 transition-opacity"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tighter uppercase leading-none">Partner with <br/> Excellence.</h2>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/contact" className="group px-12 py-6 bg-[#F97316] text-white rounded-2xl font-black uppercase text-xs tracking-widest flex items-center gap-3 hover:bg-[#22C55E] transition-colors">
                Collaborate <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/[0.03] pointer-events-none uppercase">
            AUTHORITY
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default AchievementPage;