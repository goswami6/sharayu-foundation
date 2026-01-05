import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Landmark, ShieldCheck, Sparkles, QrCode, Smartphone, Zap, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PremiumDonate() {
  const [copied, setCopied] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const [donationCount, setDonationCount] = useState(1284);

  useEffect(() => {
    const interval = setInterval(() => {
      setDonationCount(prev => prev + Math.floor(Math.random() * 2));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const bankDetails = {
    bankName: "Punjab and Sindh Bank",
    branch: "Lakhimpur Kheri",
    ifsc: "PSIB0000308",
    accName: "Sharayu Foundation",
    accNumber: "0381000504257",
    upiId: "mt9581725@oksbi"
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setActiveId(id);
    setCopied(true);
    setTimeout(() => { setCopied(false); setActiveId(null); }, 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <section id="donation" className="relative py-32 bg-[#F8FAFC] overflow-hidden">
      {/* ANIMATED GLOWING TOP BORDER */}
      <div className="absolute top-0 left-0 w-full h-[2px] overflow-hidden pointer-events-none">
        {/* The Moving Beam */}
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
          className="w-1/2 h-full bg-gradient-to-r from-transparent via-[#F97316] to-transparent shadow-[0_0_15px_rgba(249,115,22,0.8)]"
        />

        {/* The Static Soft Glow Base */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F97316]/20 to-transparent" />
      </div>
      {/* Layered Background Animations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.05, 0.03] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-[#0F2D5C] rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.02, 0.04, 0.02] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-[#F97316] rounded-full blur-[100px]"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 relative z-10"
      >

        {/* Top Status Bar */}
        <div className="flex justify-center mb-16">
          <motion.div
            variants={itemVariants}
            className="px-6 py-2 bg-white/80 backdrop-blur-md rounded-full shadow-xl shadow-slate-200/50 border border-white flex items-center gap-4"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-6 h-6 rounded-full bg-slate-300 border-2 border-white" />
              ))}
            </div>
            <p className="text-[10px] font-black uppercase tracking-tighter text-slate-500">
              <span className="text-[#22C55E] tabular-nums">{donationCount.toLocaleString()}</span> souls contributed this month
            </p>
          </motion.div>
        </div>

        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.h2
            variants={itemVariants}
            className="text-6xl md:text-8xl font-black text-[#0F2D5C] leading-[0.85] tracking-[-0.04em] mb-6"
          >
            Invest in <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] via-[#FF9D5C] to-[#F97316] bg-[length:200%_auto] animate-gradient">Humanity.</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-slate-400 font-bold uppercase tracking-[0.5em] text-[10px]">Secure Institutional Gateway</motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

          {/* Left: Bank Details */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 bg-white rounded-[3.5rem] p-10 md:p-14 shadow-[0_40px_100px_-20px_rgba(15,45,92,0.08)] border border-white/50 relative overflow-hidden group"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 relative z-10">
              <div className="flex items-center gap-5">
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  className="w-16 h-16 bg-[#0F2D5C] rounded-2xl flex items-center justify-center text-white shadow-2xl"
                >
                  <Landmark size={30} />
                </motion.div>
                <div>
                  <h3 className="text-3xl font-black text-[#0F2D5C] tracking-tight">Direct Deposit</h3>
                  <p className="text-[10px] font-black text-[#22C55E] uppercase tracking-widest mt-1">Institutional Transparency Verified</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {[
                { label: "Account Title", value: bankDetails.accName, id: 'name', full: true },
                { label: "Bank Institution", value: bankDetails.bankName, id: 'bank' },
                { label: "Account Number", value: bankDetails.accNumber, id: 'acc', copy: true },
                { label: "IFSC System Code", value: bankDetails.ifsc, id: 'ifsc', copy: true },
              ].map((item, idx) => (
                <div key={idx} className={`${item.full ? 'md:col-span-2' : ''} group/item relative`}>
                  <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-2 group-hover/item:text-[#F97316] transition-colors duration-300">
                    {item.label}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className={`text-[#0F2D5C] font-black ${item.full ? 'text-2xl' : 'text-lg'} font-mono tabular-nums`}>
                      {item.value}
                    </p>
                    {item.copy && (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => copyToClipboard(item.value, item.id)}
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-300 hover:bg-[#0F2D5C] hover:text-white transition-all shadow-sm"
                      >
                        {activeId === item.id ? <Check size={16} /> : <Copy size={16} />}
                      </motion.button>
                    )}
                  </div>
                  <div className="h-[1px] w-full bg-slate-100 mt-2 group-hover/item:bg-[#F97316] transition-all duration-500" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: QR Scanner with Animated Border Beam */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 relative group"
          >
            <div className="absolute -inset-[2px] rounded-[4.1rem] overflow-hidden pointer-events-none">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_280deg,#F97316_320deg,transparent_360deg)] opacity-100"
              />
            </div>

            <div className="bg-[#0F2D5C] rounded-[4rem] p-12 text-center text-white relative z-10 h-full flex flex-col items-center justify-center overflow-hidden shadow-2xl">
              <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-[#F97316]/20 rounded-full blur-[100px]" />

              <div className="relative z-10 w-full flex flex-col items-center">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-12 h-1 bg-[#F97316] mb-10 rounded-full"
                />
                <h4 className="text-3xl font-black tracking-tight mb-2">Scan to Donate.</h4>
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] mb-10">Zero-Latency Payment</p>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative p-4 bg-white rounded-[3.5rem] shadow-[0_0_50px_rgba(249,115,22,0.2)] mb-12 group/qr"
                >
                  <img src="/scanner.jpg" className="w-56 h-auto rounded-[2.5rem]" alt="QR" />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-3 -right-3 w-12 h-12 bg-[#F97316] rounded-2xl flex items-center justify-center shadow-xl"
                  >
                    <QrCode size={20} className="text-white" />
                  </motion.div>
                </motion.div>

                <div className="w-full bg-white/5 backdrop-blur-md rounded-[2rem] p-6 mb-10 border border-white/10 group-hover:bg-white/10 transition-colors">
                  <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-3">Foundation UPI ID</p>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#F97316] font-mono font-black text-sm">{bankDetails.upiId}</span>
                    <button onClick={() => copyToClipboard(bankDetails.upiId, 'upi')} className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all">
                      {activeId === 'upi' ? <Check size={18} /> : <Copy size={18} />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-6 opacity-40">
                  <Smartphone size={20} />
                  <div className="h-[1px] w-12 bg-white/20" />
                  <span className="text-[10px] font-black uppercase tracking-widest">PhonePe • GPay • Paytm</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer Actions */}
        <motion.div
          variants={itemVariants}
          className="mt-32 flex flex-col md:flex-row items-center justify-between border-t border-slate-200 pt-12 gap-8"
        >
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 bg-[#22C55E]/10 rounded-full border border-[#22C55E]/20 flex items-center justify-center text-[#22C55E]">
              <ShieldCheck size={24} />
            </div>
            <div>
              <p className="text-[#0F2D5C] font-black text-xs uppercase tracking-widest">End-to-End Encrypted</p>
              <p className="text-slate-400 text-[10px] font-bold uppercase mt-1">PCI DSS Compliant Infrastructure</p>
            </div>
          </div>

          <motion.button
            whileHover={{ x: 5 }}
            className="group flex items-center gap-4 bg-[#0F2D5C] text-white px-10 py-5 rounded-[1.5rem] shadow-2xl hover:bg-[#F97316] transition-all duration-500"
          >
            <Link to="/contact" className="font-black text-xs uppercase tracking-[0.2em]">Contact Now</Link>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

      </motion.div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 4s linear infinite;
        }
      `}} />
    </section>
  );
}