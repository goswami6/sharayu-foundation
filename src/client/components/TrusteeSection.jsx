import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, ShieldCheck, FileText, Fingerprint, Star, ArrowUpRight, Scale, CheckCircle, Globe, Shield } from 'lucide-react';

export default function TrusteeSovereign() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  const credentials = [
    { label: "Registration", value: "U88900UP2025NPL218816", icon: <FileText />, color: "text-[#22C55E]", bg: "bg-[#22C55E]/10" },
    { label: "Taxation (TAN)", value: "LKNS28536E", icon: <Award />, color: "text-[#F97316]", bg: "bg-[#F97316]/10" },
    { label: "Trust PAN", value: "ABPCS5668F", icon: <Fingerprint />, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "NGO Status", value: "National Recognition", icon: <ShieldCheck />, color: "text-indigo-500", bg: "bg-indigo-500/10" }
  ];

  return (
    <section ref={containerRef} className="relative py-20 lg:py-32 bg-white overflow-hidden">
      {/* 1. BACKGROUND ELEMENTS - Hidden on very small screens for performance */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 pointer-events-none hidden sm:block">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(15,45,92,0.03)_0%,transparent_70%)]" />
        <div className="absolute top-1/4 left-0 w-64 lg:w-96 h-64 lg:h-96 bg-[#F97316]/[0.02] blur-[80px] lg:blur-[120px]" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* 2. HEADER SECTION - Adjusted text sizes for mobile */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="h-[1px] w-8 lg:w-12 bg-gradient-to-r from-transparent to-[#22C55E]" />
            <span className="text-[#22C55E] font-black uppercase tracking-[0.3em] lg:tracking-[0.5em] text-[8px] lg:text-[10px]">Global Sovereignty</span>
            <div className="h-[1px] w-8 lg:w-12 bg-gradient-to-l from-transparent to-[#22C55E]" />
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl lg:text-7xl font-black text-[#0F2D5C] leading-[1.1] lg:leading-[0.9] mb-6 lg:mb-8 tracking-tighter"
          >
            Governance <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#F97316]/50">&</span> Legitimacy
          </motion.h2>

          <motion.p 
            className="text-slate-500 text-base lg:text-xl font-medium leading-relaxed px-2"
          >
            Our leadership ensures total accountability. Sharayu operates with a 
            <span className="text-[#0F2D5C]"> "Zero-Error" </span> compliance policy.
          </motion.p>
        </div>

        {/* 3. RESPONSIVE BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          
          {/* LEADERSHIP PORTRAIT - Full width on mobile, 5 cols on desktop */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 group"
          >
            <div className="h-full bg-[#0F2D5C] rounded-[2.5rem] lg:rounded-[3.5rem] p-8 lg:p-10 flex flex-col justify-between overflow-hidden shadow-2xl">
              <div className="relative z-10">
                <div className="relative inline-block mb-8 lg:mb-10">
                  <img
                    src="CHAIRMAN_IMAGE_URL"
                    alt="Chairman"
                    className="w-32 h-32 lg:w-48 lg:h-48 rounded-[2rem] lg:rounded-[2.5rem] object-cover border-2 border-white/10"
                  />
                  <div className="absolute -bottom-2 -right-2 lg:-bottom-4 lg:-right-4 bg-[#F97316] p-3 lg:p-4 rounded-xl lg:rounded-2xl shadow-xl">
                    <Star className="text-white fill-white" size={18} />
                  </div>
                </div>
                <h3 className="text-3xl lg:text-4xl font-black text-white tracking-tight mb-2 italic">Manoj Tomar</h3>
                <p className="text-[#22C55E] font-black uppercase tracking-[0.4em] text-[9px] lg:text-[10px]">Executive Chairman</p>
              </div>

              <div className="relative z-10 mt-8 lg:mt-12 pt-6 lg:pt-8 border-t border-white/10">
                <button className="flex items-center gap-3 text-white/60 hover:text-white transition-colors font-black uppercase tracking-widest text-[9px] lg:text-[10px]">
                  Executive Message <ArrowUpRight size={14} className="text-[#F97316]" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* COMPLIANCE STATS - Grid shifts from 1 to 2 columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
            {credentials.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-[#F8FAFC] rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-8 border border-slate-100 flex flex-col justify-between hover:bg-white hover:shadow-xl transition-all group"
              >
                <div className={`${item.bg} ${item.color} w-12 h-12 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl flex items-center justify-center mb-6 lg:mb-8`}>
                    {item.icon && React.cloneElement(item.icon, { size: 20, strokeWidth: 2.5 })}
                </div>
                <div>
                  <p className="text-[8px] lg:text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{item.label}</p>
                  <h4 className="text-[#0F2D5C] font-black text-lg lg:text-xl mb-4 lg:mb-6 tracking-tight break-all uppercase">{item.value}</h4>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={12} className="text-[#22C55E]" />
                    <span className="text-[8px] lg:text-[9px] font-bold text-slate-600 uppercase">Verified Secure</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. TRUST FOOTER - Stacks vertically on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 lg:mt-8 bg-slate-50 border border-slate-100 rounded-[2rem] lg:rounded-[3rem] p-6 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12"
        >
          <div className="flex flex-col sm:flex-row items-center gap-4 lg:gap-6 text-center sm:text-left">
            <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-white shadow-lg flex items-center justify-center border border-slate-100 shrink-0">
              <Shield className="text-[#0F2D5C]" size={28} lg:size={32} />
            </div>
            <div>
              <p className="text-[#0F2D5C] font-black uppercase text-[10px] lg:text-xs tracking-widest mb-1">Government Approved Seal</p>
              <p className="text-slate-500 text-xs lg:text-sm font-medium">Ministry of Corporate Affairs & Income Tax Dept.</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 lg:gap-4">
            {['80G Certified', '12A Registered', 'CSR-1 Authority'].map((tag) => (
              <div key={tag} className="px-4 py-2 lg:px-6 lg:py-3 bg-white rounded-xl lg:rounded-2xl shadow-sm border border-slate-100 text-[9px] lg:text-[11px] font-black text-[#0F2D5C]">
                {tag}
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}