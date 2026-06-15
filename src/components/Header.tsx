import { useState, useEffect } from "react";
import { PageId } from "../types";
import { Menu, X, Phone, Award } from "lucide-react";

interface HeaderProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "courses", label: "Our Courses" },
    { id: "results", label: "Success Stories" },
    { id: "admission", label: "Admissions Form" },
    { id: "contact", label: "Contact Us" },
  ];

  return (
    <>
      {/* Top micro-banner */}
      <div className="bg-brand-blue-dark text-brand-gold-pale border-b border-brand-gold/10 text-xs py-2 px-4 shadow-sm select-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1.5 text-brand-gold">
              <span className="inline-block w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
              Admissions Open 2026-27
            </span>
            <span className="text-white/40">|</span>
            <span className="hover:text-brand-gold transition duration-200">
              Founder & Director: Chand Modak
            </span>
          </div>
          <div className="flex items-center gap-5 text-[11px] sm:text-xs">
            <a href="tel:+918507448779" className="flex items-center gap-1 hover:text-brand-gold transition duration-200">
              <Phone size={12} className="text-brand-gold" />
              +91 85074 48779
            </a>
          </div>
        </div>
      </div>

      {/* Primary Sticky Header */}
      <nav
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled ? "glass-nav shadow-lg py-3" : "bg-brand-blue-royal/95 border-b border-white/5 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo and Brand Identity */}
            <div
              onClick={() => setCurrentPage("home")}
              className="flex items-center gap-3 cursor-pointer group select-none"
            >
              <div className="relative shrink-0 transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/logo.svg"
                  alt="THE CAREER CAMPUS Logo"
                  className="h-12 w-12 sm:h-14 sm:w-14 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <h1 className="text-lg sm:text-2xl font-serif font-bold uppercase tracking-wider text-white leading-none">
                  The Career <span className="text-brand-gold font-sans font-extrabold">Campus</span>
                </h1>
                <p className="text-[10px] sm:text-xs text-brand-gold-light tracking-widest uppercase font-semibold mt-1">
                  "The Way You Like"
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1.5 lg:gap-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsOpen(false);
                  }}
                  className={`relative px-3 py-2 text-sm font-medium tracking-wide transition-all duration-300 rounded-md select-none ${
                    currentPage === item.id
                      ? "text-brand-gold-pale bg-brand-gold-deep/20 border border-brand-gold/30"
                      : "text-white/80 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                  {currentPage === item.id && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-brand-gold rounded-full" />
                  )}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage("admission")}
                className="ml-4 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-brand-gold hover:bg-brand-gold-light text-brand-blue-royal rounded shadow-md hover:shadow-brand-gold/20 transition-all duration-300 gold-gradient-bg"
              >
                Enroll Now
              </button>
            </div>

            {/* Mobile menu trigger */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white hover:text-brand-gold p-2 duration-200"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile slide-down drawer */}
        {isOpen && (
          <div className="md:hidden glass-nav border-t border-brand-gold/20 absolute left-0 right-0 py-4 px-6 shadow-xl animate-fade-in">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left py-3 px-4 rounded-lg text-sm font-semibold transition ${
                    currentPage === item.id
                      ? "bg-brand-gold text-brand-blue-royal font-bold"
                      : "text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <button
                onClick={() => {
                  setCurrentPage("admission");
                  setIsOpen(false);
                }}
                className="w-full mt-2 text-center py-3 px-4 font-semibold text-xs uppercase tracking-wider bg-brand-gold hover:bg-brand-gold-light text-brand-blue-royal rounded shadow-sm gold-gradient-bg"
              >
                Enroll Now (Free Counseling)
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
