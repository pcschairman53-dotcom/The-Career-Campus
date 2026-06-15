import { useState } from "react";
import { PageId } from "../types";
import { COURSES } from "../data";
import { CheckCircle2, ChevronRight, Award, MessageCircle, BookOpen, Layers } from "lucide-react";

interface CoursesViewProps {
  setCurrentPage: (page: PageId) => void;
  setSelectedCourseName?: (name: string) => void;
}

export default function CoursesView({ setCurrentPage, setSelectedCourseName }: CoursesViewProps) {
  const [activeTab, setActiveTab] = useState<"all" | "academic" | "competitive">("all");

  const filteredCourses = COURSES.filter((c) => {
    if (activeTab === "all") return true;
    return c.category === activeTab;
  });

  const handleEnrollClick = (courseTitle: string) => {
    if (setSelectedCourseName) {
      setSelectedCourseName(courseTitle);
    }
    setCurrentPage("admission");
  };

  const startWhatsAppInquiry = (courseTitle: string) => {
    const text = `Hello THE CAREER CAMPUS Team, I am interested in seeking admission or details regarding the course: "${courseTitle}". Please share batch timings and structures.`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/+918507448779?text=${encoded}`, "_blank");
  };

  return (
    <div className="bg-brand-blue-dark min-h-screen text-white relative">
      {/* Visual background lights */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-brand-blue-light/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-brand-gold/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        
        {/* Page Head */}
        <div className="text-center space-y-4 mb-16 select-none">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
            Educational syllabus matrix
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight text-white leading-tight">
            Academic & Competitive <br />
            <span className="gold-gradient-text font-sans font-extrabold block mt-2">
              Programs Catalog
            </span>
          </h1>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-brand-gold-pale/80 font-medium">
            Discover modern structured curricula built under the personal supervision of Chand Modak. Select a track corresponding to your study targets.
          </p>

          {/* Interactive filter switcher */}
          <div className="flex justify-center p-1.5 bg-brand-blue-royal/80 border border-brand-gold/10 rounded-xl max-w-sm sm:max-w-md mx-auto mt-8 relative">
            <button
              onClick={() => setActiveTab("all")}
              className={`flex-1 py-2.5 px-4 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300 ${
                activeTab === "all"
                  ? "bg-brand-gold text-brand-blue-dark shadow-md font-extrabold"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              All Courses
            </button>
            <button
              onClick={() => setActiveTab("academic")}
              className={`flex-1 py-2.5 px-4 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300 ${
                activeTab === "academic"
                  ? "bg-brand-gold text-brand-blue-dark shadow-md font-extrabold"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              Academic (K12)
            </button>
            <button
              onClick={() => setActiveTab("competitive")}
              className={`flex-1 py-2.5 px-4 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300 ${
                activeTab === "competitive"
                  ? "bg-brand-gold text-brand-blue-dark shadow-md font-extrabold"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              Competitive
            </button>
          </div>
        </div>

        {/* Dynamic List */}
        <div className="space-y-16">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="glass-panel rounded-2xl overflow-hidden border border-brand-gold/20 shadow-2xl bg-gradient-to-br from-brand-blue-royal/70 to-brand-blue-dark/95 hover:border-brand-gold/45 duration-300 grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Side: Illustrative image & Tag highlights */}
              <div className="lg:col-span-5 relative min-h-[250px] lg:min-h-full">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover brightness-[0.85] group-hover:brightness-100 transition-all duration-500 absolute inset-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-brand-blue-dark via-brand-blue-dark/25 to-transparent flex flex-col justify-between p-6 sm:p-8 z-10">
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-brand-gold text-brand-blue-dark font-extrabold text-[10px] uppercase tracking-widest rounded-full shadow-md">
                      {course.category === "academic" ? "School Boards K-12" : "Govt Careers"}
                    </span>
                  </div>

                  {/* Syllabus / boards target tag details */}
                  <div className="space-y-3 bg-brand-blue-dark/75 p-4 rounded-xl border border-brand-gold/15 backdrop-blur-md">
                    <p className="text-xs text-brand-gold-light uppercase tracking-wider font-extrabold flex items-center gap-1">
                      <Layers size={14} />
                      Syllabus & Targets Coverage
                    </p>
                    
                    {course.grades && (
                      <div className="flex flex-wrap gap-1">
                        {course.grades.map((g, idx) => (
                          <span key={idx} className="text-[10px] bg-white/10 text-white px-2 py-0.5 rounded">
                            {g}
                          </span>
                        ))}
                      </div>
                    )}

                    {course.boards && (
                      <div className="flex flex-wrap gap-1.5 items-center">
                        <span className="text-[10px] text-white/50">Boards:</span>
                        {course.boards.map((b, idx) => (
                          <span key={idx} className="text-[10px] font-bold text-brand-gold border border-brand-gold/30 px-1.5 py-0.2 rounded bg-brand-gold/5">
                            {b}
                          </span>
                        ))}
                      </div>
                    )}

                    {course.specs && (
                      <div className="flex flex-wrap gap-1">
                        {course.specs.map((s, idx) => (
                          <span key={idx} className="text-[10px] bg-white/5 text-brand-gold-pale/80 px-2 py-0.5 rounded">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Side: Copy/Features/Benefits & CTA */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-8">
                
                {/* Upper Body Info */}
                <div className="space-y-4">
                  <h3 className="text-2xl sm:text-3.5xl font-serif font-bold text-white tracking-tight leading-none group-hover:text-brand-gold-pale duration-200">
                    {course.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed font-normal">
                    {course.description}
                  </p>
                </div>

                {/* Features vs Benefits grid split */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-brand-gold/10">
                  {/* Features Column */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold text-brand-gold uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="text-brand-gold" />
                      Class Features Included
                    </h4>
                    <ul className="space-y-1.5">
                      {course.features.map((feature, idx) => (
                        <li key={idx} className="text-[12px] sm:text-[13px] text-white/75 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-brand-gold rounded-full shrink-0 mt-2" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits Column */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold text-brand-gold uppercase tracking-wider flex items-center gap-1.5">
                      <Award size={13} className="text-brand-gold" />
                      Core Learning Benefits
                    </h4>
                    <ul className="space-y-1.5">
                      {course.benefits.map((benefit, idx) => (
                        <li key={idx} className="text-[12px] sm:text-[13px] text-white/75 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full shrink-0 mt-2" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Course-level CTAs */}
                <div className="pt-6 border-t border-brand-gold/10 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => handleEnrollClick(course.title)}
                    className="flex-1 py-3 bg-brand-gold text-brand-blue-dark text-xs font-bold uppercase tracking-wider rounded-xl shadow-md cursor-pointer hover:bg-brand-gold-light transition duration-200 text-center flex items-center justify-center gap-1"
                  >
                    <span>Request Admission Slot</span>
                    <ChevronRight size={14} />
                  </button>
                  
                  <button
                    onClick={() => startWhatsAppInquiry(course.title)}
                    className="flex-1 py-3 bg-brand-blue-royal border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500 hover:text-white transition duration-200 text-xs font-bold uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle size={15} />
                    <span>Inquire via WhatsApp</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Dynamic FAQ / Policy Segment */}
        <section className="mt-24 bg-brand-blue-royal/30 rounded-2xl border border-brand-gold/10 p-6 sm:p-10 text-center space-y-6 select-none">
          <div className="mx-auto w-12 h-12 bg-brand-gold/10 border border-brand-gold/30 rounded-full flex items-center justify-center text-brand-gold">
            <BookOpen size={24} />
          </div>
          <div>
            <h4 className="text-lg font-bold font-serif text-white">Can't Find Your Targeted Exam Track?</h4>
            <p className="text-sm text-white/70 max-w-xl mx-auto pt-2">
              Our registered methodology—<em>"The Way You Like"</em>—means we are fully capable of drafting separate individual test modules, targeted doubt workshops, or selective subject batches for custom school boards.
            </p>
          </div>
          <button
            onClick={() => setCurrentPage("contact")}
            className="px-6 py-2.5 bg-brand-gold text-brand-blue-dark font-bold text-xs uppercase tracking-wider rounded-lg hover:scale-105 duration-200"
          >
            Schedule Free Mentor Audit Now
          </button>
        </section>

      </div>
    </div>
  );
}
