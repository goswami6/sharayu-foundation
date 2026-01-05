import React from 'react';
import HeroSection from '../components/HeroSection';
import { motion } from 'framer-motion';
import { Quote, Award, TrendingUp, Users, Zap } from 'lucide-react';
import { Heart, Briefcase, GraduationCap, ArrowUpRight } from 'lucide-react';

const TeamPage = () => {
   const directors = [
    {
      name: "Mrs. Sharmila Pawar",
      role: "Director - Sharayu Group",
      image: "https://sharayugroup.com/wp-content/uploads/2020/12/sharmilaPawar1.jpg",
      bio: "A philanthropist and motivator, she serves as the Chairperson of Sharayu Foundation. She is a pillar of strength to our woman workforce and a proponent of social entrepreneurship.",
      tag: "Philanthropy",
      icon: Heart
    },
    {
      name: "Mr. Amarsinh Patil",
      role: "Director - Sharayu Group",
      image: "https://sharayugroup.com/wp-content/uploads/2020/12/amrasinh.jpg",
      bio: "A Management Graduate with 22 years of experience in General Management. He specializes in operational excellence and relationship management across diverse fields.",
      tag: "Operations",
      icon: Briefcase
    },
    {
      name: "Mr. Yugendra Pawar",
      role: "Director - Sharayu Group",
      image: "https://sharayugroup.com/wp-content/uploads/2020/12/yugendraPawar.jpg",
      bio: "A Finance & Insurance graduate from Northeastern University, Boston. He brings a Gen-Next vision to technology and real estate with a core belief that 'Nothing is Impossible'.",
      tag: "Innovation",
      icon: GraduationCap
    }
  ];
   const stats = [
    { label: "Global Projects", value: "15+" },
    { label: "Years of Excellence", value: "12+" },
    { label: "Lives Empowered", value: "50k+" },
    { label: "Industry Sectors", value: "06+" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };
  return (
    <>
      <HeroSection
        badge="The Architects of Change"
        title="OUR"
        highlightText="LEADERSHIP."
        subtitle="Meet the visionaries, thinkers, and executors driving the Sharayu Group toward a future of holistic growth."
        bgImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
        sideText="SHARAYU COLLECTIVE"
      />
      <section className="py-24 bg-white relative overflow-hidden px-6">
        {/* Background Decorative Element - Adjusted for White BG */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#F97316]/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#0F2D5C]/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

            {/* --- IMAGE BLOCK --- */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5 relative group"
            >
              {/* Soft Shadow behind the image for Depth on White BG */}
              <div className="absolute inset-4 bg-[#0F172A]/5 rounded-[3.5rem] blur-2xl -z-10" />

              <div className="relative z-10 aspect-square rounded-[3rem] overflow-hidden border border-slate-100 shadow-xl">
                <img
                  src="https://sharayugroup.com/wp-content/uploads/2020/12/shrinivasPawar.jpg"
                  alt="Mr. Shrinivas Pawar"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                {/* Overlay adjusted for light theme */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-40" />
              </div>

              {/* Floating Experience Badge */}
              <div className="absolute -bottom-6 -right-6 bg-[#EA580C] p-8 rounded-3xl shadow-[0_20px_50px_rgba(234,88,12,0.3)] z-20 hidden md:block">
                <p className="text-white font-black text-4xl leading-none">CMD</p>
                <p className="text-white/90 text-[10px] uppercase tracking-widest font-bold mt-2">Visionary Leader</p>
              </div>
            </motion.div>

            {/* --- CONTENT BLOCK --- */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h4 className="text-[#EA580C] font-black uppercase tracking-[0.4em] text-xs mb-4">Leadership Profile</h4>
                <h2 className="text-5xl md:text-7xl font-black text-[#0F172A] tracking-tighter mb-2">
                  Mr. Shrinivas <br /> Pawar
                </h2>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mb-10">
                  Chairman & Managing Director – Sharayu Group
                </p>

                {/* The Quote Block - Light Mode Styling */}
                <div className="relative p-8 rounded-[2rem] bg-slate-50 border border-slate-100 mb-10 group hover:border-[#EA580C]/30 transition-all hover:shadow-lg">
                  <Quote className="absolute top-6 right-8 text-[#EA580C]/10 group-hover:text-[#EA580C]/20 transition-colors" size={40} />
                  <p className="text-xl md:text-2xl text-slate-700 font-light italic leading-relaxed relative z-10">
                    “Success Comes with Hard Work, Respect for People, Teamwork & Continuous Improvement… That’s What We Believe In.”
                  </p>
                </div>

                {/* Biography Text - Optimized for Legibility on White */}
                <div className="space-y-6 text-slate-600 text-lg leading-relaxed font-normal">
                  <p>
                    Born into an <span className="text-[#0F172A] font-bold">agrarian family in Pune</span>, Mr. Shrinivas Pawar remains deeply attached to his origins. Every business venture within the Sharayu Group reflects these roots, blending heritage with modern enterprise.
                  </p>
                  <p>
                    His journey began in the <span className="text-[#0F172A] font-bold">Automobile Sector</span>, where his commitment to excellence transformed Sharayu Automobiles into one of India’s largest and fastest-growing dealerships. Today, his leadership continues to expand the Group’s footprint across global sectors.
                  </p>
                </div>

                {/* Key Pillars - Modern Stat Row (Light Mode) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
                  {[
                    { icon: Users, label: "Teamwork" },
                    { icon: TrendingUp, label: "Growth" },
                    { icon: Award, label: "Excellence" },
                    { icon: Zap, label: "Innovation" }
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-md transition-all">
                      <item.icon className="text-[#EA580C] mb-2" size={20} />
                      <span className="text-[10px] text-slate-800 font-black uppercase tracking-tighter">{item.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>
      {/* states */}
      <div className="max-w-7xl mx-auto px-6 mb-32 py-6">
      {/* Container with subtle glass effect on white background */}
      <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white border border-slate-100 p-2 rounded-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
        
        {stats.map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center py-12 px-6 relative group hover:bg-slate-50 transition-colors rounded-[3rem]"
          >
            {/* Value with heavy black weight */}
            <p className="text-5xl lg:text-6xl font-black text-[#0F172A] mb-3 tracking-tighter group-hover:scale-105 transition-transform duration-500">
              {stat.value}
            </p>
            
            {/* Label with Sharayu Orange Accent */}
            <p className="text-[10px] font-black text-[#EA580C] uppercase tracking-[0.3em] leading-none">
              {stat.label}
            </p>

            {/* Vertical Divider - only on Desktop and not for the last item */}
            {i !== stats.length - 1 && (
              <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-gradient-to-b from-transparent via-slate-200 to-transparent" />
            )}
          </motion.div>
        ))}
      </div>
    </div>

      {/* core team section */}
      <section className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20 text-center lg:text-left">
          <h4 className="text-[#EA580C] font-black uppercase tracking-[0.4em] text-xs mb-4">Board of Directors</h4>
          <h2 className="text-4xl md:text-6xl font-black text-[#0F172A] tracking-tighter">
            The Visionary <span className="italic font-light">Collective.</span>
          </h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {directors.map((director, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="group relative flex flex-col h-full bg-slate-50 rounded-[2.5rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/4] overflow-hidden">
                <img 
                  src={director.image} 
                  alt={director.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Floating Category Tag */}
                <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full shadow-sm">
                  <span className="text-[10px] font-black text-[#EA580C] uppercase tracking-widest flex items-center gap-2">
                    <director.icon size={12} /> {director.tag}
                  </span>
                </div>
              </div>

              {/* Text Content */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="mb-4">
                  <h3 className="text-2xl font-black text-[#0F172A] tracking-tight group-hover:text-[#EA580C] transition-colors duration-300">
                    {director.name}
                  </h3>
                  <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mt-1">
                    {director.role}
                  </p>
                </div>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-8 flex-grow">
                  {director.bio}
                </p>

                {/* Bottom Signature Action */}
                <div className="pt-6 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-[10px] font-black text-[#0F172A]/40 uppercase tracking-widest">Leadership Profile</span>
                  <motion.div 
                    whileHover={{ rotate: 45 }}
                    className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#EA580C]"
                  >
                    <ArrowUpRight size={18} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
    {/* contact section */}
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
                Join the Group
              </button>
            </motion.div>
            
            {/* Animated Background Text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25vw] font-black text-white/[0.01] pointer-events-none select-none">
              SHARAYU
            </div>
          </section>


    </>
  );
};

export default TeamPage;






