import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Download, FileText, ExternalLink, Award, Landmark, Scale, ScrollText, Sparkles, CheckCircle } from 'lucide-react';
import HeroSection from '../components/HeroSection';

const CertificationPage = () => {
  const legalDocs = [
    {
      title: "80G Registration",
      subtitle: "Tax Benefit for Partners",
      id: "CERT-80G-2024",
      desc: "Enabling our corporate partners and individual donors to claim 50% tax deduction under the Income Tax Act.",
      icon: <Scale className="text-[#F97316]" />,
      status: "Active"
    },
    {
      title: "12A Certification",
      subtitle: "Tax Exemption Status",
      id: "REG-12A-1102",
      desc: "Official recognition granting the foundation exemption from income tax, ensuring 100% fund utilization for impact.",
      icon: <Landmark className="text-[#0F2D5C]" />,
      status: "Verified"
    },
    {
      title: "Trust Deed",
      subtitle: "Constitutional Instrument",
      id: "TRUST-SHIV-4421",
      desc: "The primary legal document outlining the group's governance structure, bylaws, and ethical principles.",
      icon: <ScrollText className="text-[#0F2D5C]" />,
      status: "Certified"
    },
    {
      title: "CSR Form 1",
      subtitle: "MCA Registration",
      id: "CSR-REG-0092",
      desc: "Registered with the Ministry of Corporate Affairs (MCA) to execute large-scale CSR projects for global entities.",
      icon: <Award className="text-[#22C55E]" />,
      status: "Registered"
    }
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-[#0F2D5C] selection:text-white">
      <HeroSection 
  badge="Governance • Ethics • Compliance"
  title="VERIFIED"
  highlightText="AUTHORITY."
  subtitle="Operating with radical transparency and adherence to global regulatory standards to ensure every partnership is built on absolute trust."
  bgImage="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070" // A high-end legal/architectural aesthetic
  sideText="COMPLIANCE 2026"
/>
      
      {/* --- CORPORATE HERO SECTION --- */}
      <section className="relative py-32 bg-white overflow-hidden">
        {/* BRAND GRADIENTS */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0F2D5C]/5 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#22C55E]/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-16">

          {/* TEXT CONTENT */}
          <div className="max-w-3xl text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-[#0F2D5C] text-[10px] font-black uppercase tracking-[0.3em] mb-8"
            >
              <ShieldCheck size={14} className="text-[#22C55E]" />
              Standardized Governance
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-8xl font-black text-[#0F2D5C] mb-8 leading-[0.9] tracking-tighter"
            >
              LEGAL <span className="text-[#F97316]">INTEGRITY.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-500 text-xl font-medium leading-relaxed max-w-xl"
            >
              We adhere to rigorous regulatory frameworks. Our certifications 
              ensure that every partnership is built on a foundation of trust and accountability.
            </motion.p>
          </div>

          {/* DYNAMIC TRUST SEAL */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-[#0F2D5C]/5 blur-3xl rounded-full" />

            <div className="relative w-64 h-64 md:w-80 md:h-80 bg-white rounded-full border border-slate-100 shadow-[0_20px_50px_rgba(15,45,92,0.08)] flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 bg-[#0F2D5C]/5 rounded-2xl flex items-center justify-center mb-5 rotate-3 group-hover:rotate-0 transition-transform">
                <CheckCircle size={36} className="text-[#22C55E]" />
              </div>

              <span className="text-[#0F2D5C] font-black text-2xl mb-1 tracking-tighter uppercase">Verified Entity</span>
              <span className="text-[#F97316] text-[10px] font-black uppercase tracking-[0.4em]">REG: E-12345/MH</span>

              {/* SPINNING BRAND RINGS */}
              <div className="absolute inset-2 border-t-2 border-r-2 border-[#0F2D5C]/10 rounded-full animate-[spin_15s_linear_infinite]"></div>
              <div className="absolute inset-0 border-b-2 border-l-2 border-[#F97316]/20 rounded-full animate-[spin_20s_linear_infinite_reverse]"></div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-24">

        {/* --- DOCUMENTS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {legalDocs.map((doc, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-[#F8FAFC] p-10 rounded-[3rem] border border-slate-100 hover:border-[#0F2D5C]/20 transition-all duration-500 flex flex-col justify-between"
            >
              <div className="flex justify-between items-start mb-12">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  {doc.icon}
                </div>
                <div className="text-right">
                    <span className="block text-[10px] font-black text-[#0F2D5C] tracking-widest uppercase mb-1">Status</span>
                    <span className="text-[10px] font-black text-[#22C55E] tracking-widest bg-[#22C55E]/10 px-4 py-1.5 rounded-full uppercase">
                    {doc.status}
                    </span>
                </div>
              </div>

              <div>
                <h3 className="text-3xl font-black text-[#0F2D5C] mb-2 tracking-tighter uppercase">{doc.title}</h3>
                <p className="text-[#F97316] font-black text-[10px] uppercase tracking-[0.3em] mb-6">{doc.subtitle}</p>
                <p className="text-slate-500 font-medium leading-relaxed mb-10 text-lg">
                  {doc.desc}
                </p>
                <p className="text-[11px] font-mono text-slate-400 mb-8 tracking-tighter">REF ID: {doc.id}</p>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 flex items-center justify-center gap-3 bg-[#0F2D5C] text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-[#F97316] transition-all duration-300 shadow-xl shadow-blue-900/10">
                  <Download size={16} />
                  Download Documentation
                </button>
                <button className="w-16 h-16 flex items-center justify-center bg-white border border-slate-100 text-slate-400 rounded-2xl hover:text-[#0F2D5C] hover:border-[#0F2D5C] transition-all">
                  <ExternalLink size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- AUTHORITY INFO BOX (Navy/Blue) --- */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="bg-[#0F2D5C] rounded-[4rem] p-12 md:p-20 text-white flex flex-col lg:flex-row items-center gap-16 overflow-hidden relative group"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#22C55E]/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F97316]/10 rounded-full blur-[100px]"></div>

          <div className="relative z-10 flex-1 text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter uppercase leading-none">Radical <br/>Transparency.</h2>
            <p className="text-slate-300 text-xl font-light mb-12 max-w-2xl leading-relaxed">
              We operate under a glass-box policy. Our annual financial audits 
              and project reports are published quarterly to ensure absolute fiscal accountability.
            </p>
            <button className="px-10 py-5 bg-[#F97316] text-white rounded-full font-black uppercase text-[10px] tracking-[0.3em] hover:bg-white hover:text-[#0F2D5C] transition-all shadow-2xl active:scale-95">
              Contact Compliance Dept
            </button>
          </div>

          <div className="relative z-10 w-full md:w-auto animate-[bounce_4s_infinite]">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-[2.5rem] shadow-2xl">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-14 h-14 bg-[#22C55E] text-white rounded-2xl flex items-center justify-center shadow-lg">
                  <FileText size={24} />
                </div>
                <div>
                  <p className="font-black text-lg leading-tight tracking-tight uppercase">Audit Report 2024</p>
                  <p className="text-[10px] text-[#22C55E] font-black uppercase tracking-widest mt-1">Status: Verified • 4.2 MB</p>
                </div>
              </div>
              <button className="w-full py-4 bg-white text-[#0F2D5C] rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:bg-[#F97316] hover:text-white">
                Review Full Report
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CertificationPage;