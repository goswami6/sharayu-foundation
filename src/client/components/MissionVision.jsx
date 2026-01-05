import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Eye, Heart, Shield, Award, ChevronDown, ChevronUp, Zap } from "lucide-react";

export default function MissionVision() {
  const [isExpanded, setIsExpanded] = useState(false);

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <section className="relative py-24 lg:py-32 bg-[#F8FAFC] overflow-hidden">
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
      {/* ------------------------------------- */}

      {/* PRE-COMPUTED GLASS BACKGROUND ELEMENTS */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-[#0F2D5C]/[0.03] rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-[#F97316]/[0.03] rounded-full blur-[100px]" />
      </div>
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-[#22C55E]/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER SECTION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20"
        >
          <div>
            <span className="text-[#22C55E] font-black uppercase tracking-[0.3em] text-xs mb-4 block">
              Strategic Roadmap
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-[#0F2D5C] leading-none">
              Purpose <span className="text-[#F97316]">&</span> Direction
            </h2>
          </div>
          <div className="md:text-right max-w-md">
            <p className="text-slate-500 font-medium">
              We don't just dream of change; we engineer it through calculated
              social interventions and unswerving commitment.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* LEFT COLUMN: CORE VALUES (The Foundation) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-[#0F2D5C] rounded-[2.5rem] p-10 text-white shadow-2xl shadow-blue-900/20 relative overflow-hidden">
              <Zap className="absolute top-8 right-8 text-[#F97316] opacity-20" size={120} />

              <h3 className="text-2xl font-bold mb-10 flex items-center gap-3 relative z-10">
                <Award className="text-[#22C55E]" /> Core Values
              </h3>

              <div className="space-y-8 relative z-10">
                {[
                  { icon: <Heart fill="#F97316" />, label: "Compassion", desc: "Serving every soul with radical empathy.", color: "text-[#F97316]" },
                  { icon: <Shield />, label: "Integrity", desc: "Transparent stewardship of every contribution.", color: "text-[#22C55E]" },
                  { icon: <Target />, label: "Action", desc: "Measured impact over hollow promises.", color: "text-blue-400" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-5 group">
                    <div className={`w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-widest">{item.label}</h4>
                      <p className="text-blue-100/70 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm">
              <p className="text-[#0F2D5C] font-bold italic leading-relaxed">
                "Realizing the divine within by serving the divine in others."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-[2px] bg-[#22C55E]" />
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">Sharayu Philosophy</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: VISION & MISSION (The Engine) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 p-8 lg:p-12 relative"
          >
            <div className="flex flex-col h-full">

              {/* Vision Section */}
              <div className="mb-12">
                <div className="inline-flex items-center gap-3 text-[#F97316] font-black uppercase tracking-widest text-xs mb-6">
                  <Eye size={20} /> Our Vision
                </div>
                <h4 className="text-3xl font-extrabold text-[#0F2D5C] mb-4">A Society Rooted in "Seva"</h4>
                <p className="text-slate-600 text-lg leading-relaxed">
                  We envision a future where spiritual enlightenment and material well-being
                  coexist. A world where no individual is left behind due to background or belief.
                </p>
              </div>

              {/* Collapsible Mission Details */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-8 border-t border-slate-100">
                      <div className="inline-flex items-center gap-3 text-[#22C55E] font-black uppercase tracking-widest text-xs mb-6">
                        <Target size={20} /> Our Mission
                      </div>
                      <p className="text-slate-600 mb-8">
                        Executing sustainable grassroots initiatives to tackle poverty and health:
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          "Vedic & Modern Education",
                          "Healthcare for Rural India",
                          "Women Empowerment",
                          "Elderly Food Security"
                        ].map((txt, i) => (
                          <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="w-2 h-2 rounded-full bg-[#F97316]" />
                            <span className="text-sm font-bold text-[#0F2D5C]">{txt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-auto pt-10">
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="w-full flex items-center justify-between p-6 rounded-2xl bg-[#F8FAFC] hover:bg-slate-100 transition-colors group"
                >
                  <span className="text-[#0F2D5C] font-black uppercase tracking-widest text-xs">
                    {isExpanded ? "Show Less" : "Discover Strategic Path"}
                  </span>
                  <div className={`p-2 rounded-full bg-white shadow-sm transition-transform duration-500 ${isExpanded ? 'rotate-180' : ''}`}>
                    <ChevronDown size={20} className="text-[#F97316]" />
                  </div>
                </button>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}