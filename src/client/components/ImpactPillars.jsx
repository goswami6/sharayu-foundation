import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Rocket, HeartPulse, TreePine, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ImpactPillars = () => {
  const pillars = [
    {
      id: 'A',
      title: "Empowered Education",
      desc: "Providing resources and modern learning tools to children in underserved areas.",
      icon: <GraduationCap size={32} />,
      color: "from-blue-500 to-indigo-600",
      shadow: "shadow-blue-200"
    },
    {
      id: 'B',
      title: "Self-Help & Startups",
      desc: "Supporting families to launch small startups to secure basic needs and sustainable income.",
      icon: <Rocket size={32} />,
      color: "from-[#F97316] to-[#EA580C]",
      shadow: "shadow-orange-200"
    },
    {
      id: 'C',
      title: "Community Healthcare",
      desc: "Organizing community-based health programs and medical camps on the Narmada banks.",
      icon: <HeartPulse size={32} />,
      color: "from-[#22C55E] to-[#16A34A]",
      shadow: "shadow-green-200"
    },
    {
      id: 'D',
      title: "Environmental Protection",
      desc: "Dedicated programs to protect forests, local nature, and the sacred river ecosystem.",
      icon: <TreePine size={32} />,
      color: "from-emerald-500 to-teal-600",
      shadow: "shadow-teal-200"
    }
  ];

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-[#0F2D5C] text-5xl font-black tracking-tighter mb-4">
            Our Action <span className="text-[#F97316]">Plan.</span>
          </h2>
          <p className="text-slate-500 max-w-xl font-medium">
            Managed by Manoj Tomar, these four pillars form the foundation of our 
            immediate deployment strategy as contributions are received.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, idx) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 relative group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-8 shadow-lg ${item.shadow}`}>
                {item.icon}
              </div>
              
              <span className="absolute top-8 right-8 text-4xl font-black text-slate-100 group-hover:text-[#F97316]/10 transition-colors">
                {item.id}
              </span>

              <h3 className="text-[#0F2D5C] text-xl font-black mb-4 leading-tight">
                {item.title}
              </h3>
              
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                {item.desc}
              </p>

              <div className="pt-4 border-t border-slate-50">
                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#F97316]">
                  Learn Strategy <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Donation CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 bg-[#0F2D5C] p-8 lg:p-12 rounded-[3rem] flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          <div className="text-center lg:text-left">
            <h4 className="text-white text-3xl font-black tracking-tight mb-2">Help us kickstart the work plan.</h4>
            <p className="text-white/60 text-sm font-medium">Your donation directly fuels these 4 major initiatives.</p>
          </div>
          <Link to="/donation" className="bg-[#F97316] text-white px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-2xl shadow-orange-500/40 hover:scale-105 transition-transform">
            Contribute Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactPillars;