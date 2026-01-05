import { Heart, ExternalLink, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

export default function TopBanner() {
  return (
    // Background: Very soft blue-grey to make the white logo area pop later
    <div className="w-full bg-[#F8FAFC] border-b border-[#0F2D5C]/10">
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Spiritual Greeting - Using the Brand Blue for authority */}
        <div className="flex items-center gap-2">
          <span className="text-[#0F2D5C] font-bold tracking-[0.1em] text-xs md:text-sm uppercase">
             In the Spirit of Service
          </span>
        </div>

        {/* Action Buttons & Message */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          <p className="hidden lg:block text-slate-500 font-medium text-xs md:text-sm">
            Join our mission to empower and transform lives.
          </p>
          
          <div className="flex items-center gap-3">
            {/* Membership Link - Hover effect uses the Brand Green */}
            <Link
              to="/user/auth"
              className="group flex items-center gap-1.5 text-slate-700 hover:text-[#22C55E] px-2 py-1 text-xs md:text-sm font-semibold transition-colors"
            >
              <UserPlus size={14} className="text-[#22C55E]" />
              <span>Join as Member</span>
            </Link>

            {/* Vertical Divider */}
            <div className="h-4 w-[1px] bg-slate-200 hidden sm:block"></div>

            {/* Donate Now Button - Using the Brand Orange for high visibility */}
            <a
              href="/donation"
              target="_blank"
              rel="noreferrer noopener"
              className="group flex items-center gap-1.5 bg-[#F97316] hover:bg-[#EA580C] text-white px-4 py-1.5 rounded-lg font-bold text-xs md:text-sm transition-all shadow-md shadow-orange-500/20"
            >
              <Heart size={14} fill="currentColor" className="text-white" />
              <span>Support Our Cause</span>
              <ExternalLink size={14} className="opacity-70 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}