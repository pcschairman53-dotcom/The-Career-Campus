import React, { useState, useEffect } from "react";
import { PageId } from "../types";
import { CheckCircle2, Star, Calendar, Users, Award, ShieldCheck, Mail, Send } from "lucide-react";
import { GOOGLE_SCRIPT_URL, WHATSAPP_NUMBER } from "../config";

interface AdmissionViewProps {
  selectedCourseName?: string;
  setSelectedCourseName?: (name: string) => void;
}

export default function AdmissionView({ selectedCourseName, setSelectedCourseName }: AdmissionViewProps) {
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    mobileNumber: "",
    email: "",
    gradeClass: "Class XI (Science)",
    courseInterested: selectedCourseName || "Class XI & XII Integrated Science Program",
    notes: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [ticketId, setTicketId] = useState("");

  // Keep state updated if parent component sends selectedCourseName
  useEffect(() => {
    if (selectedCourseName) {
      setFormData(prev => ({
        ...prev,
        courseInterested: selectedCourseName
      }));
    }
  }, [selectedCourseName]);

  const classesList = [
    "Class I to V Primary",
    "Class VI to VIII Middle",
    "Class IX",
    "Class X",
    "Class XI (Science)",
    "Class XI (Commerce)",
    "Class XI (Arts)",
    "Class XII (Science)",
    "Class XII (Commerce)",
    "Class XII (Arts)",
    "College Undergraduate",
    "Graduate / Aspirant",
    "Other/General Enquiry"
  ];

  const coursesList = [
    "Class I to X Foundation Program",
    "Class XI & XII Integrated Science Program",
    "Class XI & XII Commerce Masterclass",
    "Class XI & XII Humanties/Arts Program",
    "UPSC & BPSC/JPSC Civil Services Program",
    "SSC (CGL, CHSL, GD) & Railway Exam Prep",
    "Banking (IBPS PO, Clerk, SBI PO) Elite Course",
    "General Admission Counseling"
  ];

  const admissionSteps = [
    {
      step: "01",
      title: "Submit Online Enquiry",
      desc: "Fill in the lead credentials form on the right. We process online records instantly."
    },
    {
      step: "02",
      title: "Personal Mentorship Counseling",
      desc: "Attend a free comprehensive alignment session with Chand Modak to map student potential."
    },
    {
      step: "03",
      title: "Optimal Course Mapping",
      desc: "Assign the ideal batch frequency, syllabus booklets, and reference lists based on counseling."
    },
    {
      step: "04",
      title: "Admission Confirmation",
      desc: "Fulfill documentation procedures, receive student analytics tokens and start classes."
    }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.mobileNumber) {
      setErrorMsg("Student Name and Mobile Number are required components.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      // 1. Submit to existing local backend safely to preserve database view
      let ticket = "";
      try {
        const localResponse = await fetch("/api/leads", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        });
        const localResult = await localResponse.json();
        if (localResult.success) {
          ticket = localResult.leadId;
        }
      } catch (localErr) {
        console.warn("Local storage optional backend failed, continuing to Google Sheets...", localErr);
      }

      // 2. Submit to Google Sheets (Google Apps Script Web App URL)
      const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
      const sheetsPayload = {
        timestamp,
        studentName: formData.studentName,
        parentName: formData.parentName || "",
        mobileNumber: formData.mobileNumber,
        email: formData.email || "",
        gradeClass: formData.gradeClass,
        courseInterested: formData.courseInterested,
        notes: formData.notes || ""
      };

      const sheetsResponse = await fetch(GOOGLE_SCRIPT_URL.trim(), {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8" // text/plain reduces CORS preflight issues on standard default Apps Scripts
        },
        body: JSON.stringify(sheetsPayload)
      });

      // Google Script with direct JSON sometimes fails preflight depending on deployment settings, text/plain allows safe dispatching.
      // Also, opaque or OK is considered sent, as long as it does not throw.
      if (!sheetsResponse.ok && sheetsResponse.status !== 0) {
        throw new Error(`Google Sheets responded with status: ${sheetsResponse.status}`);
      }

      // Success flows
      setSuccess(true);
      if (ticket) {
        setTicketId(ticket);
      }

      // Construct WhatsApp pre-filled link details
      const messageText = `New Admission Enquiry

Student Name: ${formData.studentName}
Parent Name: ${formData.parentName || "N/A"}
Mobile: ${formData.mobileNumber}
Email: ${formData.email || "N/A"}
Class: ${formData.gradeClass}
Course: ${formData.courseInterested}
Notes: ${formData.notes || "N/A"}

Submitted from:
THE CAREER CAMPUS Website`;

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;

      // Reset form variables
      setFormData({
        studentName: "",
        parentName: "",
        mobileNumber: "",
        email: "",
        gradeClass: "Class XI (Science)",
        courseInterested: "Class XI & XII Integrated Science Program",
        notes: ""
      });

      if (setSelectedCourseName) {
        setSelectedCourseName("");
      }

      // Automatically trigger opening WhatsApp in a new browser tab
      setTimeout(() => {
        window.open(
          whatsappUrl,
          "_blank",
          "noopener,noreferrer"
        );
      }, 300);

    } catch (err) {
      console.error("Enquiry submission failed", err);
      setErrorMsg("Failed to submit the enquiry sheet. Please verify your internet connection or check Sheets setup and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-brand-blue-dark min-h-screen text-white relative">
      {/* visual lights */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-brand-gold/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        
        {/* Header Block */}
        <div className="text-center space-y-4 mb-16 select-none">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
            Join Dhanbad's Best Coaching Center
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight leading-tight">
            Admission & <br />
            <span className="gold-gradient-text font-sans font-extrabold block mt-2">
              Course Enquiry 2026-27
            </span>
          </h1>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-brand-gold-pale/80 font-medium">
            Take your first step towards academic greatness or a government job. Fill in the credentials below to secure your counseling slot.
          </p>
        </div>

        {/* Content Splitting Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Flow timeline & Guidance pointers */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Step Timeline explanation */}
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white border-b border-brand-gold/25 pb-3">
                Our Secure Admission Process
              </h3>
              
              <div className="space-y-6 relative pl-4 border-l border-brand-gold/20">
                {admissionSteps.map((step, idx) => (
                  <div key={idx} className="relative group">
                    <div className="absolute -left-[30px] top-0 w-6 h-6 rounded-full bg-brand-gold text-brand-blue-dark font-extrabold text-[11px] flex items-center justify-center border-2 border-brand-blue-dark shadow">
                      {step.step}
                    </div>
                    <div className="space-y-1.5 pl-4">
                      <h4 className="font-bold text-white text-base group-hover:text-brand-gold-light transition">
                        {step.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quality Seals card */}
            <div className="glass-panel p-6 rounded-2xl border border-brand-gold/15 space-y-4 select-none">
              <h4 className="text-brand-gold font-bold text-sm tracking-wider uppercase flex items-center gap-2">
                <ShieldCheck size={16} />
                The Career Campus Admissions Seal
              </h4>
              <ul className="space-y-2 text-xs text-white/70">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand-gold shrink-0" />
                  <span>Interactive batches are capped at low seating thresholds.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand-gold shrink-0" />
                  <span>No upfront token payments requested during initial counseling.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand-gold shrink-0" />
                  <span>Weekly doubt solving batches are free with standard courses.</span>
                </li>
              </ul>
              
              <div className="pt-2 flex items-center gap-3">
                <div className="flex gap-1 text-brand-gold">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-brand-gold" />)}
                </div>
                <span className="text-[10px] text-white/50 tracking-wider">★ Rated 4.9/5 by 500+ Dhanbad Parents</span>
              </div>
            </div>

          </div>

          {/* Right Column: Lead Submission form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl border border-brand-gold/25 shadow-2xl p-8 sm:p-10 bg-gradient-to-br from-brand-blue-royal/70 to-brand-blue-dark/95">
              
              {success ? (
                <div className="text-center py-12 space-y-6">
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500 rounded-full flex items-center justify-center text-emerald-400 mx-auto animate-bounce">
                    <CheckCircle2 size={36} />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-emerald-400">Enquiry Logged Securely!</h3>
                    <p className="text-sm text-emerald-300 max-w-md mx-auto font-semibold">
                      Thank you. Your enquiry has been submitted successfully.
                    </p>
                    <p className="text-xs text-white/70 max-w-md mx-auto">
                      Thank you for choosing <strong>THE CAREER CAMPUS</strong> in Dhanbad, Jharkhand. Director Chand Modak's counseling desk has received your request.
                    </p>
                  </div>

                  {ticketId && (
                    <div className="bg-brand-blue-slate/60 border border-brand-gold/30 p-4 rounded-xl max-w-sm mx-auto select-all">
                      <p className="text-[10px] uppercase tracking-widest text-brand-gold">Official Admission Slip token ID</p>
                      <p className="text-lg font-bold text-white tracking-widest pt-1">{ticketId}</p>
                    </div>
                  )}

                  <div className="space-y-3 pt-4">
                    <p className="text-xs text-white/50">
                      Our desk will reach you via Mobile/WhatsApp shortly. You can also bypass queue waiting times by messaging directly.
                    </p>
                    
                    <div className="flex justify-center gap-4">
                      <a
                        href={`https://wa.me/+918507448779?text=Hello%20THE%20CAREER%20CAMPUS%20Team%2C%20I%20have%20submitted%20my%20online%20admission%20form%20for%20enquiry%20ID%20${ticketId}.%20Please%20schedule%20my%20counseling%20session.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition duration-200"
                      >
                        Ping on WhatsApp Now
                      </a>
                      
                      <button
                        onClick={() => {
                          setSuccess(false);
                          setTicketId("");
                        }}
                        className="px-6 py-3 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs font-semibold uppercase tracking-wider rounded-xl duration-200"
                      >
                        Submit New Request
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-1 border-b border-white/10 pb-4">
                    <h3 className="text-2xl font-serif font-bold text-white">Student Enrollment Form</h3>
                    <p className="text-xs text-brand-gold-light tracking-wide uppercase font-semibold">Enter accurate details for free educational validation</p>
                  </div>

                  {errorMsg && (
                    <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-300 text-xs rounded-xl">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Student Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="studentName" className="text-xs text-white/80 font-semibold tracking-wide">
                        Student Full Name <span className="text-brand-gold">*</span>
                      </label>
                      <input
                        type="text"
                        name="studentName"
                        id="studentName"
                        value={formData.studentName}
                        onChange={handleChange}
                        placeholder="e.g. Priyanshu Ranjan"
                        required
                        className="w-full bg-brand-blue-dark/90 border border-brand-gold/20 focus:border-brand-gold rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand-gold duration-200"
                      />
                    </div>

                    {/* Parent Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="parentName" className="text-xs text-white/80 font-semibold tracking-wide">
                        Father's / Guardian Name
                      </label>
                      <input
                        type="text"
                        name="parentName"
                        id="parentName"
                        value={formData.parentName}
                        onChange={handleChange}
                        placeholder="e.g. Sunil Kumar Ranjan"
                        className="w-full bg-brand-blue-dark/90 border border-brand-gold/20 focus:border-brand-gold rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand-gold duration-200"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Mobile Number */}
                    <div className="space-y-1.5">
                      <label htmlFor="mobileNumber" className="text-xs text-white/80 font-semibold tracking-wide">
                        Primary Mobile / WhatsApp <span className="text-brand-gold">*</span>
                      </label>
                      <input
                        type="tel"
                        name="mobileNumber"
                        id="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        placeholder="e.g. +91 85074 48779"
                        required
                        className="w-full bg-brand-blue-dark/90 border border-brand-gold/20 focus:border-brand-gold rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand-gold duration-200"
                      />
                    </div>

                    {/* Email address */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs text-white/80 font-semibold tracking-wide">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. priyanshu.ranjan@example.com"
                        className="w-full bg-brand-blue-dark/90 border border-brand-gold/20 focus:border-brand-gold rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand-gold duration-200"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Class/Grade Selector */}
                    <div className="space-y-1.5">
                      <label htmlFor="gradeClass" className="text-xs text-white/80 font-semibold tracking-wide">
                        Select Current Class / Position
                      </label>
                      <select
                        name="gradeClass"
                        id="gradeClass"
                        value={formData.gradeClass}
                        onChange={handleChange}
                        className="w-full bg-brand-blue-dark/90 border border-brand-gold/20 focus:border-brand-gold rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none cursor-pointer duration-200"
                      >
                        {classesList.map((c, idx) => (
                          <option key={idx} value={c} className="bg-brand-blue-royal">
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Course Interested Selector */}
                    <div className="space-y-1.5">
                      <label htmlFor="courseInterested" className="text-xs text-white/80 font-semibold tracking-wide">
                        Program Interested In
                      </label>
                      <select
                        name="courseInterested"
                        id="courseInterested"
                        value={formData.courseInterested}
                        onChange={handleChange}
                        className="w-full bg-brand-blue-dark/90 border border-brand-gold/20 focus:border-brand-gold rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none cursor-pointer duration-200"
                      >
                        {coursesList.map((c, idx) => (
                          <option key={idx} value={c} className="bg-brand-blue-royal">
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Notes & Prior academic stats */}
                  <div className="space-y-1.5">
                    <label htmlFor="notes" className="text-xs text-white/80 font-semibold tracking-wide">
                      Academic Background or Additional Inquiries (Optional)
                    </label>
                    <textarea
                      name="notes"
                      id="notes"
                      rows={3}
                      value={formData.notes || ""}
                      onChange={handleChange}
                      placeholder="e.g. Scored 91% in Class X Boards. Interested in weekend UPSC foundation seminars."
                      className="w-full bg-brand-blue-dark/90 border border-brand-gold/20 focus:border-brand-gold rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand-gold duration-200"
                    />
                  </div>

                  {/* Submit buttons */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-brand-gold hover:bg-brand-gold-light text-brand-blue-dark font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-transform hover:scale-[1.01] duration-200 flex items-center justify-center gap-2 gold-gradient-bg"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-brand-blue-dark" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                        </svg>
                        Sending credentials...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <span>Initiate Admission Enquiry Desk</span>
                        <Send size={14} />
                      </span>
                    )}
                  </button>

                  <p className="text-center text-[10px] text-white/45 max-w-sm mx-auto">
                    By submitting, you allow the administration of THE CAREER CAMPUS Dhanbad to message or call you back on the supplied coordinates to verify your registration.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
