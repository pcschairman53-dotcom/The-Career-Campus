import React from "react";
import { Award, Trophy, Star, Medal } from "lucide-react";

interface AchievementBadgeProps {
  id: string;
  exam: string;
  className?: string;
}

export default function AchievementBadge({ exam, className = "w-14 h-14" }: AchievementBadgeProps) {
  // Determine badge type based on exam
  let badgeText = "🏆 Civil Services Selection";
  let icon = <Trophy className="text-brand-gold w-6 h-6 sm:w-7 sm:h-7" />;
  let colorStyles = "from-brand-blue-dark via-brand-blue-royal to-brand-blue-slate border-brand-gold/60 text-brand-gold";
  let glowColor = "rgba(212, 163, 89, 0.4)"; // brand-gold

  const lowerExam = exam.toLowerCase();
  
  if (lowerExam.includes("upsc")) {
    badgeText = "🏅 UPSC Selection";
    icon = <Medal className="text-brand-gold w-6 h-6 sm:w-7 sm:h-7" />;
    colorStyles = "from-brand-blue-dark via-brand-blue-royal to-brand-blue-slate border-brand-gold text-brand-gold";
    glowColor = "rgba(212, 163, 89, 0.5)";
  } else if (lowerExam.includes("ssc")) {
    badgeText = "🎖 SSC Selection";
    icon = <Award className="text-brand-gold-pale w-6 h-6 sm:w-7 sm:h-7" />;
    colorStyles = "from-brand-blue-dark via-brand-blue-royal to-brand-blue-slate border-brand-gold-pale/80 text-brand-gold-pale";
    glowColor = "rgba(224, 215, 185, 0.4)";
  } else if (lowerExam.includes("banking") || lowerExam.includes("bank") || lowerExam.includes("sbi")) {
    badgeText = "⭐ Banking Selection";
    icon = <Star className="text-yellow-400 w-6 h-6 sm:w-7 sm:h-7 fill-yellow-400/20" />;
    colorStyles = "from-brand-blue-dark via-brand-blue-royal to-brand-blue-slate border-yellow-400/60 text-yellow-400";
    glowColor = "rgba(250, 204, 21, 0.4)";
  } else {
    // Falls back to Civil Services Selection for JPSC, BPSC, Board Toppers / other selections
    badgeText = "🏆 Civil Services Selection";
    icon = <Trophy className="text-brand-gold w-6 h-6 sm:w-7 sm:h-7" />;
    colorStyles = "from-brand-blue-dark via-brand-blue-royal to-brand-blue-slate border-brand-gold/60 text-brand-gold";
    glowColor = "rgba(212, 163, 89, 0.4)";
  }

  return (
    <div className={`relative group/badge flex-shrink-0 select-none ${className}`}>
      {/* Outer Glow Effect with Hover Animation */}
      <div 
        className="absolute inset-0 rounded-full blur-md opacity-25 group-hover/badge:opacity-60 duration-300 transition-all scale-95 group-hover/badge:scale-110"
        style={{ backgroundColor: glowColor }}
      />
      
      {/* Main Badge Body */}
      <div className={`w-full h-full rounded-full bg-gradient-to-br ${colorStyles} border-2 flex items-center justify-center relative shadow-[0_4px_20px_rgba(0,0,0,0.4)] group-hover/badge:border-white transition-all duration-300 hover:rotate-6`}>
        {/* Inner Golden Border Accent */}
        <div className="absolute inset-0.5 rounded-full border border-brand-gold/20" />
        
        {/* Shiny Overlay Effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-70" />
        
        {/* SVG Icon */}
        <div className="relative z-10 duration-300 transform group-hover/badge:scale-110 group-hover/badge:animate-bounce">
          {icon}
        </div>
      </div>

      {/* Premium Elegant Tooltip showing selection name */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-brand-blue-dark/95 border border-brand-gold/40 rounded-lg text-[10px] font-bold text-brand-gold-pale whitespace-nowrap opacity-0 scale-95 pointer-events-none group-hover/badge:opacity-100 group-hover/badge:scale-100 transition-all duration-300 shadow-xl z-50">
        <span className="flex items-center gap-1.5">
          {badgeText}
        </span>
      </div>
    </div>
  );
}
