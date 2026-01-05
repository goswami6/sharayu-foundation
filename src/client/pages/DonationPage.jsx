import React, { useState } from 'react';
import { User, Building2, Phone, Heart, ArrowRight, ShieldCheck, Waves, Info, Sparkles, QrCode, Globe, Target, CreditCard } from 'lucide-react';
import DonateSection from '../components/DonateSection';
import HeroSection from '../components/HeroSection';

const DonationPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    hometown: '',
    phone: '',
    selectedTier: null
  });

  const donationTiers = [
    { id: 1, label: "Community Member", amount: "₹ 10,000" },
    { id: 2, label: "Social Advocate", amount: "₹ 50,000" },
    { id: 3, label: "Foundation Partner", amount: "₹ 1,00,000", popular: true },
    { id: 4, label: "Bronze Corporate", amount: "₹ 2,00,000" },
    { id: 5, label: "Silver Corporate", amount: "₹ 5,00,000" },
    { id: 6, label: "Gold Corporate", amount: "₹ 10,00,000" },
    { id: 7, label: "Platinum Leader", amount: "₹ 25,00,000" },
    { id: 8, label: "Diamond Visionary", amount: "₹ 50,00,000" },
    { id: 9, label: "Legacy Patron", amount: "₹ 1,00,00,000" },
    { id: 10, label: "Infrastructure Support", amount: "₹ 5,000" },
    { id: 11, label: "Education Seva", amount: "₹ 2,500" },
    { id: 12, label: "Daily Meal Support", amount: "₹ 1,000" },
  ];

  const selectedTierData = donationTiers.find(t => t.id === formData.selectedTier);

  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      {/* --- CORPORATE HERO HEADER --- */}
    
       <HeroSection
        badge="Empowering Through Giving"
        title="FUEL THE"
        highlightText="MISSION."
        subtitle="Your contribution directly funds our CSR initiatives—from Vedic education to rural healthcare. 
            Join Sharayu Group in building a sustainable and illuminated future."
        bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000"
      />

      <div className="max-w-7xl mx-auto px-6 -mt-16 pb-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* --- LEFT SIDE: DONOR INFO & PAYMENT --- */}
          <div className="lg:col-span-5 space-y-8">
            {/* Form Section */}
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
              <h3 className="text-[11px] font-black text-[#0F172A] uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
                <User size={18} className="text-[#F97316]" /> Donor Particulars
              </h3>
              <div className="space-y-6">
                <div className="group">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">Full Name / Organization</label>
                  <div className="relative">
                    <input type="text" placeholder="John Doe or Sharayu Ltd" className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-[#F97316] focus:bg-white outline-none transition-all placeholder:text-slate-300 font-medium" />
                    <User className="absolute left-4 top-4 text-slate-300 group-focus-within:text-[#F97316] transition-colors" size={20} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="group">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">Location</label>
                        <div className="relative">
                            <input type="text" placeholder="City" className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-[#F97316] outline-none transition-all font-medium" />
                            <Building2 className="absolute left-4 top-4 text-slate-300" size={20} />
                        </div>
                    </div>
                    <div className="group">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">Mobile</label>
                        <div className="relative">
                            <input type="text" placeholder="+91" className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-[#F97316] outline-none transition-all font-medium" />
                            <Phone className="absolute left-4 top-4 text-slate-300" size={20} />
                        </div>
                    </div>
                </div>
              </div>
            </div>

            {/* Payment Section */}
            <div className="bg-[#0F172A] p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#F97316]/20 rounded-full blur-3xl"></div>
               <div className="relative z-10">
                  <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl mb-6">
                    <ShieldCheck className="text-[#F97316]" size={18} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Encrypted Gateway</span>
                  </div>
                  <h4 className="text-3xl font-black mb-2 uppercase tracking-tighter">Instant Transfer</h4>
                  <p className="text-slate-400 text-sm font-light mb-8">Scan with any UPI app to support our foundation.</p>
                  
                  <div className="bg-white/5 border border-white/10 p-6 rounded-2xl mb-8 backdrop-blur-md group-hover:border-[#F97316]/50 transition-colors">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-[9px] text-[#F97316] uppercase font-black tracking-[0.2em] mb-1">Official UPI ID</p>
                            <p className="text-2xl font-black tracking-tight uppercase">jjct3040@sbi</p>
                        </div>
                        <QrCode className="text-white/20" size={40} />
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-5 bg-white/5 rounded-2xl border border-white/5">
                    <Info className="text-[#F97316] shrink-0" size={18} />
                    <p className="text-[10px] text-slate-400 leading-relaxed font-medium uppercase tracking-wider">
                      Please share a screenshot of the transaction to our WhatsApp for the 80G Tax Exemption Certificate.
                    </p>
                  </div>
               </div>
            </div>
          </div>

          {/* --- RIGHT SIDE: TIERS GRID --- */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 md:p-14 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h3 className="text-4xl font-black text-[#0F172A] tracking-tighter uppercase">Support Levels</h3>
                  <p className="text-slate-400 text-[10px] mt-2 font-black uppercase tracking-[0.3em]">Partner in our growth story</p>
                </div>
                <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center">
                  <Target size={28} className="text-[#F97316]" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {donationTiers.map((tier) => (
                  <label 
                    key={tier.id}
                    className={`relative flex items-center justify-between p-6 rounded-2xl border-2 transition-all cursor-pointer group ${
                      formData.selectedTier === tier.id 
                      ? "border-[#F97316] bg-orange-50/50 shadow-lg shadow-orange-900/5" 
                      : "border-slate-50 bg-slate-50/50 hover:border-slate-200"
                    }`}
                  >
                    <input 
                      type="radio" name="donationTier" className="hidden" 
                      onChange={() => setFormData({...formData, selectedTier: tier.id})}
                    />
                    <div className="flex flex-col">
                      <span className={`font-black text-lg uppercase tracking-tighter ${formData.selectedTier === tier.id ? "text-[#F97316]" : "text-[#0F172A]"}`}>
                        {tier.label}
                      </span>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Impact Tier</span>
                    </div>
                    <div className="text-right">
                      <span className="font-black text-[#0F172A] text-lg">{tier.amount}</span>
                    </div>
                    {tier.popular && (
                       <div className="absolute -top-3 -right-2 bg-[#0F172A] text-white text-[8px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">Recommended</div>
                    )}
                  </label>
                ))}
              </div>

              {/* Action Button */}
              <div className="mt-12 pt-10 border-t border-slate-100">
                {selectedTierData && (
                  <div className="flex items-center justify-between mb-8 p-6 bg-[#0F172A] rounded-2xl shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="p-2 bg-[#F97316] rounded-lg text-white">
                            <CreditCard size={20} />
                        </div>
                        <span className="text-[10px] font-black text-white uppercase tracking-widest">Selected Partnership:</span>
                    </div>
                    <span className="text-xl font-black text-[#F97316] uppercase tracking-tighter">{selectedTierData.label}</span>
                  </div>
                )}
                <button className="w-full bg-[#F97316] hover:bg-[#0F172A] text-white py-6 rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] flex items-center justify-center gap-4 transition-all duration-500 shadow-2xl shadow-orange-900/20 active:scale-[0.98] group">
                  Confirm Contribution <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* --- CORPORATE COMPLIANCE INFO --- */}
      <div className="max-w-7xl mx-auto px-6 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-5 p-10 bg-white border border-slate-100 rounded-[2rem] shadow-xl shadow-slate-200/50">
                <div className="p-4 bg-orange-50 rounded-2xl text-[#F97316]">
                    <ShieldCheck size={28} />
                </div>
                <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-[#0F172A]">80G Certified</p>
                    <p className="text-xs font-medium text-slate-400 mt-1">100% Tax Exemption Eligible</p>
                </div>
            </div>
            <div className="flex items-center gap-5 p-10 bg-white border border-slate-100 rounded-[2rem] shadow-xl shadow-slate-200/50">
                <div className="p-4 bg-orange-50 rounded-2xl text-[#F97316]">
                    <Globe size={28} />
                </div>
                <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-[#0F172A]">Global Reach</p>
                    <p className="text-xs font-medium text-slate-400 mt-1">International Donors Welcome</p>
                </div>
            </div>
            <div className="flex items-center gap-5 p-10 bg-white border border-slate-100 rounded-[2rem] shadow-xl shadow-slate-200/50">
                <div className="p-4 bg-orange-50 rounded-2xl text-[#F97316]">
                    <Target size={28} />
                </div>
                <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-[#0F172A]">Direct Impact</p>
                    <p className="text-xs font-medium text-slate-400 mt-1">100% Goes to the Project</p>
                </div>
            </div>
        </div>
      </div>

      <DonateSection />
    </div>
  );
};

export default DonationPage;