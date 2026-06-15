import { PageId } from "../types";
import { Phone, Mail, MapPin, Award, CheckCircle, Clock } from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-blue-dark text-white border-t border-brand-gold/10 select-none">
      {/* Upper Footer Segment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="shrink-0">
                <img
                  src="/logo.svg"
                  alt="THE CAREER CAMPUS Logo"
                  className="h-12 w-12 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold uppercase tracking-wider text-white">
                  The Career <span className="text-brand-gold font-sans font-extrabold">Campus</span>
                </h3>
                <p className="text-[10px] text-brand-gold-light tracking-wider font-semibold uppercase">
                  "The Way You Like"
                </p>
              </div>
            </div>
            
            <p className="text-sm text-white/70 leading-relaxed pt-2">
              Empowering students in Dhanbad with highly disciplined physical coaching, personalized academic mentoring, and rigorous training for Civil Services (UPSC/BPSC/JPSC) & state employment competitive tests.
            </p>

            <div className="flex items-center gap-2 text-xs text-brand-gold bg-brand-blue-royal/50 p-2 border border-brand-gold/10 rounded">
              <Award size={14} />
              <span>ESTD. 2015 — A Decade of Exceptional Trust</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-gold border-b border-brand-gold/20 pb-2">
              Target Frameworks
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <button onClick={() => setCurrentPage("home")} className="hover:text-brand-gold transition-colors duration-200">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage("about")} className="hover:text-brand-gold transition-colors duration-200">
                  Institute Heritage
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage("courses")} className="hover:text-brand-gold transition-colors duration-200">
                  Academic & Comp Courses
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage("results")} className="hover:text-brand-gold transition-colors duration-200">
                  Toppers & Gallery
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage("admission")} className="hover:text-brand-gold transition-colors duration-200">
                  Admission Enquiry Form
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage("contact")} className="hover:text-brand-gold transition-colors duration-200">
                  Get In Touch
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Segment */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-gold border-b border-brand-gold/20 pb-2">
              Primary Headquarters
            </h4>
            <div className="space-y-3.5 text-sm text-white/75">
              <div className="flex gap-2.5 items-start">
                <MapPin size={18} className="text-brand-gold shrink-0 mt-0.5" />
                <span>
                  Landmark Apartment,<br />
                  Sri Krishnapuri, Gol Building Road,<br />
                  Manaitand, Dhanbad, Jharkhand
                </span>
              </div>
              <div className="flex gap-2.5 items-center">
                <Phone size={16} className="text-brand-gold shrink-0" />
                <a href="tel:+918507448779" className="hover:text-brand-gold hover:underline">
                  +91 85074 48779
                </a>
              </div>
              <div className="flex gap-2.5 items-center">
                <Mail size={16} className="text-brand-gold shrink-0" />
                <a href="mailto:modakchand6@gmail.com" className="hover:text-brand-gold hover:underline">
                  modakchand6@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Hours & Local Authority */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-gold border-b border-brand-gold/20 pb-2">
              Working Window
            </h4>
            <ul className="space-y-2.5 text-xs text-white/75">
              <li className="flex items-center gap-1.5">
                <Clock size={12} className="text-brand-gold" />
                <span>Monday - Saturday: 07:00 AM - 08:30 PM</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Clock size={12} className="text-brand-gold" />
                <span>Sunday: 08:00 AM - 01:00 PM</span>
              </li>
              <li className="text-white/45 mt-2">
                Special counseling slots can be requested via Direct Whatsapp link dynamically.
              </li>
            </ul>

            <div className="pt-2">
              <button
                onClick={() => setCurrentPage("admission")}
                className="w-full py-2 bg-gradient-to-r from-brand-gold to-brand-gold-deep border border-brand-gold-light/20 text-brand-blue-dark font-semibold text-xs tracking-wider uppercase rounded hover:opacity-90 duration-200"
              >
                Arrange Guided Campus Visit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Footer section with credits & compliance */}
      <div className="bg-brand-blue-royal border-t border-brand-gold/10 py-6 text-xs text-white/45 tracking-wider font-medium select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p>© {currentYear} THE CAREER CAMPUS Dhanbad. All rights reserved.</p>
          <p className="flex flex-wrap justify-center gap-3">
            <span className="text-brand-gold-pale/30">Founder: Chand Modak</span>
            <span>•</span>
            <span>UPSC, BPSC, JPSC & School Board Specialist Hub</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
