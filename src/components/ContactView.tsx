import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, MessageSquare, Landmark, CheckSquare, Send, Copy, Check } from "lucide-react";
import { WHATSAPP_NUMBER } from "../config";

export default function ContactView() {
  const [inquiry, setInquiry] = useState({
    name: "",
    mobile: "",
    topic: "General Inquiry",
    queryText: ""
  });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const mailtoLink = "mailto:modakchand6@gmail.com?subject=THE%20CAREER%20CAMPUS%20Enquiry&body=Hello%20THE%20CAREER%20CAMPUS%20Team%2C%0A%0AI%20would%20like%20to%20know%20more%20about%20your%20courses%20and%20admissions.";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("modakchand6@gmail.com");
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.location.href = mailtoLink;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiry.name || !inquiry.mobile) return;
    setLoading(true);

    try {
      // Post to lead API to maintain original server backend capability safely
      try {
        await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentName: inquiry.name,
            mobileNumber: inquiry.mobile,
            parentName: "General Contact",
            email: "Not Provided",
            gradeClass: "Aspirant",
            courseInterested: inquiry.topic,
            notes: inquiry.queryText
          })
        });
      } catch (localErr) {
        console.warn("Local storage optional backend failed, continuing to WhatsApp direction...", localErr);
      }

      // Generate WhatsApp message contains: Name, Mobile Number, Subject, Message
      const messageText = `New Counseling Inquiry

Name: ${inquiry.name}
Mobile Number: ${inquiry.mobile}
Subject: ${inquiry.topic}
Message: ${inquiry.queryText || "N/A"}

Submitted from:
THE CAREER CAMPUS Website`;

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;

      // Open WhatsApp in a new tab
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      setSuccess(true);
      setInquiry({ name: "", mobile: "", topic: "General Inquiry", queryText: "" });
    } catch (err) {
      console.error("Free counseling dispatch failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-brand-blue-dark min-h-screen text-white relative">
      {/* Background Visual glow */}
      <div className="absolute top-1/4 right-12 w-80 h-80 bg-brand-gold/5 rounded-full blur-[90px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        
        {/* Page Head */}
        <div className="text-center space-y-4 mb-16 select-none">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
            Locate our physical campus
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight text-white leading-tight">
            Connect With Our <br />
            <span className="gold-gradient-text font-sans font-extrabold block mt-2">
              Counseling Desk
            </span>
          </h1>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-brand-gold-pale/80 font-medium">
            Have questions about fees, batch cycles, or syllabus guidelines? Visit our Gol Building Road campus or send a quick message.
          </p>
        </div>

        {/* Contact info split grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Coordinates & Business Hours */}
          <div className="lg:col-span-5 space-y-8 select-none">
            
            {/* Primary Address Info */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-brand-gold/15 space-y-6">
              <h3 className="text-lg sm:text-xl font-bold font-serif text-brand-gold border-b border-brand-gold/25 pb-3">
                Official Head Office
              </h3>
              
              <div className="space-y-5 text-sm text-white/75">
                <div className="flex gap-3.5 items-start">
                  <MapPin size={20} className="text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white text-base">THE CAREER CAMPUS</p>
                    <p className="text-xs text-white/50 pb-2">Primary Classroom Facility</p>
                    <span>
                      Landmark Apartment,<br />
                      Sri Krishnapuri,<br />
                      Gol Building Road,<br />
                      Manaitand, Dhanbad, Jharkhand
                    </span>
                  </div>
                </div>

                <div className="flex gap-3.5 items-center border-t border-white/5 pt-4">
                  <Phone size={18} className="text-brand-gold shrink-0" />
                  <div>
                    <p className="text-[10px] text-white/50 font-semibold uppercase">Direct Dial Hotline</p>
                    <a href="tel:+918507448779" className="text-base font-bold text-white hover:text-brand-gold underline duration-200">
                      +91 85074 48779
                    </a>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/5 pt-4">
                  <div className="flex gap-3.5 items-start">
                    <Mail size={18} className="text-brand-gold shrink-0 mt-1" />
                    <div>
                      <p className="text-[10px] text-white/50 font-semibold uppercase">Official Email Desk</p>
                      <a 
                        href={mailtoLink}
                        onClick={handleEmailClick}
                        className="text-base font-bold text-white hover:text-brand-gold underline duration-200 block break-all"
                      >
                        modakchand6@gmail.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 self-start sm:self-center shrink-0 pr-1 relative">
                    {/* Copy Button */}
                    <button
                      onClick={handleCopyEmail}
                      type="button"
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 text-white/70 hover:text-brand-gold border border-white/10 hover:border-brand-gold/30 transition-all duration-200 cursor-pointer flex items-center justify-center relative group"
                      title="Copy Email Address"
                    >
                      {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                      
                      {copied && (
                        <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-xl whitespace-nowrap animate-bounce z-50">
                          Email copied successfully
                        </span>
                      )}
                    </button>

                    {/* Send Email Button */}
                    <a
                      href={mailtoLink}
                      onClick={handleEmailClick}
                      className="px-3 py-2 rounded-lg bg-gradient-to-r from-brand-gold to-brand-gold-deep text-brand-blue-dark font-bold text-xs uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all duration-200 hover:shadow-lg hover:shadow-brand-gold/20 cursor-pointer flex items-center gap-1.5"
                    >
                      <span>📧 Send Email</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Business Hours */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-brand-gold/15 space-y-6">
              <h3 className="text-lg sm:text-xl font-bold font-serif text-brand-gold border-b border-brand-gold/25 pb-3">
                Working Window
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-white/75">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="flex items-center gap-2">
                    <Clock size={16} className="text-brand-gold" />
                    <span>Monday - Saturday:</span>
                  </span>
                  <span className="font-bold text-white">07:00 AM - 08:30 PM</span>
                </div>

                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="flex items-center gap-2">
                    <Clock size={16} className="text-brand-gold" />
                    <span>Sunday Batch Classes:</span>
                  </span>
                  <span className="font-bold text-white">08:00 AM - 01:00 PM</span>
                </div>

                <p className="text-xs text-white/45 italic leading-relaxed pt-1">
                  * Note: Parents hoping to consult directly on personal records with Chand Modak are recommended to arrange slot appointments over the WhatsApp helpline.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7 space-y-8">
            <div className="glass-panel rounded-2xl border border-brand-gold/25 p-6 sm:p-10 bg-gradient-to-br from-brand-blue-royal/70 to-brand-blue-dark/95">
              
              {success ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500 rounded-full flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckSquare size={24} />
                  </div>
                  <h4 className="text-xl font-serif font-bold text-white">Message Dispatched Seamlessly</h4>
                  <p className="text-sm text-white/75 max-w-sm mx-auto">
                    Thanks for your message! Our desk team at Sri Krishnapuri will review your query and call you back shortly.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-5 py-2.5 bg-brand-gold text-brand-blue-dark font-bold text-xs uppercase tracking-wider rounded"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-white/10 pb-3">
                    <h3 className="text-xl font-serif font-bold text-white">Direct Message Slip</h3>
                    <p className="text-xs text-white/55">Send a quick feedback request directly to the desk</p>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs text-white/80 font-semibold">Your Name <span className="text-brand-gold">*</span></label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      value={inquiry.name}
                      onChange={e => setInquiry(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g. Priyanshu Ranjan"
                      required
                      className="w-full bg-brand-blue-dark/90 border border-brand-gold/20 focus:border-brand-gold rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="mobile" className="text-xs text-white/80 font-semibold">Mobile Number <span className="text-brand-gold">*</span></label>
                    <input
                      type="tel"
                      name="mobile"
                      id="mobile"
                      value={inquiry.mobile}
                      onChange={e => setInquiry(prev => ({ ...prev, mobile: e.target.value }))}
                      placeholder="e.g. +91 85074 48779"
                      required
                      className="w-full bg-brand-blue-dark/90 border border-brand-gold/20 focus:border-brand-gold rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="topic" className="text-xs text-white/80 font-semibold">Select Enquiry Subject</label>
                    <select
                      name="topic"
                      id="topic"
                      value={inquiry.topic}
                      onChange={e => setInquiry(prev => ({ ...prev, topic: e.target.value }))}
                      className="w-full bg-brand-blue-dark/90 border border-brand-gold/20 focus:border-brand-gold rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none cursor-pointer"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Fee Structure Inquiry">Fee Structure Inquiry</option>
                      <option value="UPSC Civil Services Seminars">UPSC/State PSC Preparation</option>
                      <option value="Primary Class Boards">Class I to X Boards</option>
                      <option value="Senior Secondary Blocks">Class XI & XII Stream</option>
                      <option value="Feedback/Complaints">Feedback / Director Desk</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="queryText" className="text-xs text-white/80 font-semibold">Write Your Message</label>
                    <textarea
                      name="queryText"
                      id="queryText"
                      rows={4}
                      value={inquiry.queryText}
                      onChange={e => setInquiry(prev => ({ ...prev, queryText: e.target.value }))}
                      placeholder="e.g. Would like details regarding the Commerce evening batch and monthly test schedules."
                      className="w-full bg-brand-blue-dark/90 border border-brand-gold/20 focus:border-brand-gold rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-brand-gold text-brand-blue-dark font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-brand-gold-light transition duration-250 flex items-center justify-center gap-2 gold-gradient-bg"
                  >
                    <span>Send Message</span>
                    <Send size={12} />
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

        {/* Customized Map Integration illustration */}
        <section className="mt-20 select-none">
          <div className="glass-panel rounded-2xl border border-brand-gold/20 p-6 sm:p-10 text-center space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-brand-gold/15 pb-4">
              <div className="text-left space-y-1">
                <h4 className="text-lg font-bold font-serif text-white flex items-center gap-2">
                  <Landmark className="text-brand-gold" size={20} />
                  How to Reach our physical classrooms
                </h4>
                <p className="text-xs text-white/60">
                  Located near Landmark Apartment, Sri Krishnapuri, Manaitand (Gol Building Road)
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Landmark+Apartment,+Sri+Krishnapuri,+Gol+Building+Road,+Manaitand,+Dhanbad"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 bg-brand-gold text-brand-blue-dark font-extrabold text-xs uppercase tracking-wider rounded hover:bg-brand-gold-light duration-200"
              >
                Open directly in Google Maps
              </a>
            </div>

            {/* Custom stylized vector preview of location */}
            <div className="bg-brand-blue-dark/80 rounded-xl border border-white/5 py-12 px-6 flex flex-col items-center space-y-4">
              <div className="w-14 h-14 bg-brand-gold/10 text-brand-gold rounded-full flex items-center justify-center border border-brand-gold/30">
                <MapPin size={28} className="animate-bounce" />
              </div>

              <div className="max-w-md space-y-2">
                <h5 className="font-bold text-white text-base">Sri Krishnapuri, Dhanbad Headquarters</h5>
                <p className="text-xs text-white/70 leading-relaxed">
                  We are situated in the Landmark Apartment complex, easily identifiable from the popular **Gol Building Road** in the Manaitand district of Dhanbad. Public transports are readily available directly to the building.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl w-full pt-4 text-xs text-white/50">
                <div className="p-3 bg-brand-blue-royal rounded border border-white/5">
                  <p className="font-bold text-brand-gold">From Dhanbad Station</p>
                  <p className="text-[10px]">~ 2.8 KM (10 mins drive via Station Road)</p>
                </div>
                <div className="p-3 bg-brand-blue-royal rounded border border-white/5">
                  <p className="font-bold text-brand-gold">From Bank More</p>
                  <p className="text-[10px]">~ 3.5 KM (12 mins drive via Purana Bazar)</p>
                </div>
                <div className="p-3 bg-brand-blue-royal rounded border border-white/5">
                  <p className="font-bold text-brand-gold">Popular Landmark</p>
                  <p className="text-[10px]">Right near Gol Building Junction</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
