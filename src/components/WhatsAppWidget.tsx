import React, { useState } from "react";
import { MessageSquare, X, GraduationCap, Clock, HelpCircle, Coins, UserCheck, Send } from "lucide-react";
import { WHATSAPP_NUMBER } from "../config";

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = WHATSAPP_NUMBER || "918507448779";

  const quickActions = [
    {
      label: "Admission Enquiry",
      icon: GraduationCap,
      color: "bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20",
      text: "Hello THE CAREER CAMPUS team, I'm interested in seeking admission. Could you please share the registration steps and schedule?",
    },
    {
      label: "Free Counseling",
      icon: Clock,
      color: "bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20",
      text: "Hello THE CAREER CAMPUS team, I would like to book a free career/educational counseling session with your mentors.",
    },
    {
      label: "Competitive Courses",
      icon: HelpCircle,
      color: "bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20",
      text: "Hello THE CAREER CAMPUS team, please provide information and brochures for your specialized Board & Competitive programs.",
    },
    {
      label: "Fee Structure",
      icon: Coins,
      color: "bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20",
      text: "Hello THE CAREER CAMPUS team, I would like to know the fee structure, installment schemes, and any available scholarships.",
    },
    {
      label: "Talk To Director",
      icon: UserCheck,
      color: "bg-rose-500/10 text-rose-400 group-hover:bg-rose-500/20",
      text: "Hello THE CAREER CAMPUS team, I want to seek academic counseling and interact directly with Director Chand Modak.",
    },
  ];

  const handleAction = (message: string) => {
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3 select-none font-sans">
      
      {/* 2. Floating Action Panel */}
      {isOpen && (
        <div 
          className="w-[280px] xs:w-[320px] sm:w-[360px] bg-[#0c1329] border border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300 mb-2"
          id="whatsapp-panel"
        >
          {/* Panel Header */}
          <div className="bg-gradient-to-r from-emerald-600/90 to-teal-700/90 p-4 text-white relative">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white/80 hover:text-white hover:scale-110 transition-transform duration-200"
              aria-label="Close Whatsapp Desk"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <MessageSquare className="w-5 h-5 text-emerald-300" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#090d1f] rounded-full animate-pulse"></span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest animate-pulse">🟢 Online</span>
                  <span className="text-white/60 text-xs">•</span>
                  <span className="text-white/90 text-[10px] font-medium">Admission Desk</span>
                </div>
                <h4 className="font-semibold text-sm leading-tight text-white mt-0.5">THE CAREER CAMPUS</h4>
                <p className="text-[11px] text-white/75 mt-0.5">Usually replies within 2 minutes</p>
              </div>
            </div>
          </div>

          {/* Quick Actions List */}
          <div className="p-3 bg-[#0d142d]/95 divide-y divide-slate-800/50 max-h-[380px] overflow-y-auto">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2 py-1 mb-1.5">
              Select an option to chat:
            </p>
            {quickActions.map((action, idx) => {
              const Icon = action.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleAction(action.text)}
                  className="w-full flex items-center justify-between text-left p-3 hover:bg-slate-800/40 rounded-xl transition-all duration-300 group select-none cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg transition-colors duration-300 ${action.color}`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h5 className="text-xs sm:text-sm font-semibold text-slate-100 group-hover:text-emerald-400 transition-colors duration-300">
                        {action.label}
                      </h5>
                      <p className="text-[10px] text-slate-400 truncate max-w-[190px] sm:max-w-[210px] sm:mt-0.5">
                        {action.text}
                      </p>
                    </div>
                  </div>
                  <Send className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all duration-300 shrink-0" />
                </button>
              );
            })}
          </div>

          {/* Panel Footer */}
          <div className="bg-[#080d1e] px-4 py-2 text-center border-t border-slate-800/80">
            <p className="text-[10px] text-slate-400">
              © Powered by Dhanbad Help Desk Assistance
            </p>
          </div>
        </div>
      )}

      {/* 2. Floating Toggle Button with Pulse Notification Badge */}
      <div className="flex items-center gap-3">
        {/* Subtle Static Label when hovered or initialized */}
        {!isOpen && (
          <div className="bg-[#0b1227] text-white border border-slate-700/50 px-3.5 py-1.5 rounded-xl text-xs shadow-xl hidden md:flex items-center gap-2 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <div>
              <p className="font-semibold text-slate-200">Admissions Desk Open</p>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 relative group cursor-pointer ${
            isOpen 
              ? "bg-slate-700 hover:bg-slate-800 text-white rotate-90" 
              : "bg-emerald-500 hover:bg-emerald-600 hover:shadow-emerald-500/30 text-white hover:scale-105"
          }`}
          aria-label="Toggle WhatsApp Help Desk"
          id="btn-whatsapp-floating-widget"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <>
              <MessageSquare className="w-7 h-7" />
              {/* Notification Banner/Dot badge */}
              <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-lg border-2 border-[#090d1f] animate-bounce">
                Online
              </span>
            </>
          )}
        </button>
      </div>

    </div>
  );
}
