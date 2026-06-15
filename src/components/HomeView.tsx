import { PageId } from "../types";
import { STATS, ACHIEVEMENTS } from "../data";
import { 
  ArrowRight, CheckCircle, Award, Target, BookOpen, Clock, 
  HelpCircle, MessageCircle, Star, Sparkles, ShieldCheck, PhoneCall 
} from "lucide-react";
import AchievementBadge from "./AchievementBadge";

interface HomeViewProps {
  setCurrentPage: (page: PageId) => void;
}

export default function HomeView({ setCurrentPage }: HomeViewProps) {
  // Filter 3 highlight achievements to keep homepage tidy
  const premiumTeaserReviews = ACHIEVEMENTS.slice(0, 3);

  const statsIcons: Record<string, any> = {
    Award: <Award className="w-8 h-8 text-brand-gold animate-float" />,
    Users: <Award className="w-8 h-8 text-brand-gold animate-float" />, // Replaced with beautiful Award or custom
    GraduationCap: <BookOpen className="w-8 h-8 text-brand-gold animate-float" />,
    TrendingUp: <Sparkles className="w-8 h-8 text-brand-gold animate-float font-bold" />
  };

  const whyChoosePointers = [
    {
      title: "Decade of Proven Legacy",
      desc: "Founded in 2015 by Chand Modak, driving top ranks in CBSE/JAC school board systems and competitive civil service posts.",
      icon: <Award className="text-brand-gold w-6 h-6" />
    },
    {
      title: "Elite Dynamic Instructors",
      desc: "Receive customized, concept-intensive guidance directly from experienced state administrative consultants and expert academicians.",
      icon: <Sparkles className="text-brand-gold w-6 h-6" />
    },
    {
      title: "Daily Practice Problem Sheets (DPPs)",
      desc: "Ensure comprehensive learning with structured speed drills, customized mock trials, and dedicated syllabus coverage schedules.",
      icon: <Target className="text-brand-gold w-6 h-6" />
    },
    {
      title: "Parent Counseling Appraisals",
      desc: "We prioritize interactive transparency. We issue rigorous monthly reports and organize performance workshops directly with parents.",
      icon: <ShieldCheck className="text-brand-gold w-6 h-6" />
    }
  ];

  return (
    <div className="relative overflow-hidden bg-brand-blue-dark">
      {/* Premium Hero Section */}
      <section className="relative pt-16 pb-24 md:py-32 flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-blue-slate/75 via-brand-blue-dark to-brand-blue-dark min-h-[85vh] select-none">
        
        {/* Background Ambient Aesthetics */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-gold/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-blue-light/20 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          
          {/* Logo Crest Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold-light text-xs font-semibold tracking-wider uppercase animate-fade-in">
            <Sparkles size={14} className="animate-spin text-brand-gold" />
            <span>ESTD. 2015 — The Career Excellence Campus</span>
          </div>

          {/* Premium Headline */}
          <div className="max-w-4xl mx-auto space-y-4">
            <h1 className="text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white tracking-tight leading-tight">
              Build Your Future With <br />
              <span className="gold-gradient-text font-sans font-extrabold block mt-2 sm:mt-4 text-4xl xs:text-5xl sm:text-7xl md:text-8xl">
                THE CAREER CAMPUS
              </span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-base sm:text-xl text-brand-gold-pale/80 font-medium tracking-wide">
              Academic & Competitive Coaching Excellence in Dhanbad. Providing specialized tracks for <span className="text-white font-semibold">UPSC, BPSC, JPSC</span> & <span className="text-white font-semibold">Class I to XII Boards</span> under experienced state mentors.
            </p>
          </div>

          {/* Direct CTA Panel */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto pt-4">
            <button
              onClick={() => setCurrentPage("admission")}
              className="w-full sm:w-auto px-8 py-4 bg-brand-gold text-brand-blue-dark font-bold rounded-xl shadow-lg shadow-brand-gold/20 hover:scale-105 duration-300 tracking-wide uppercase text-sm gold-gradient-bg border border-brand-gold-light/40"
            >
              Enroll Now
            </button>
            
            <button
              onClick={() => setCurrentPage("contact")}
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold rounded-xl duration-300 tracking-wide text-sm"
            >
              Free Counseling
            </button>

            <a
              href="https://wa.me/+918507448779?text=Hello%20THE%20CAREER%20CAMPUS%20Team%2C%20I%20would%20like%20to%20know%20more%20about%20admissions%20and%20courses."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 duration-300 text-sm whitespace-nowrap"
            >
              <MessageCircle size={18} />
              WhatsApp Now
            </a>
          </div>

          {/* Subtext info */}
          <p className="text-xs text-white/40 tracking-wider">
            ★ Direct mentoring from Founder & Director Chand Modak • Phone Support: +91 85074 48779
          </p>
        </div>
      </section>

      {/* Statistics Panels */}
      <section className="relative -mt-16 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 select-none">
        <div className="glass-panel rounded-2xl p-6 sm:p-10 shadow-2xl border border-brand-gold/20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 divide-y sm:divide-y-0 lg:divide-x divide-brand-gold/10">
            {STATS.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-4 first:pt-0 sm:first:pt-0 last:pb-0 sm:last:pb-0 lg:p-6">
                <div className="mb-3.5 p-2 bg-brand-gold/15 rounded-lg border border-brand-gold/25">
                  {statsIcons[stat.icon] || <Award size={24} className="text-brand-gold" />}
                </div>
                <div className="text-3xl sm:text-5xl font-extrabold text-white gold-gradient-text tracking-tight mb-2">
                  {stat.number}
                </div>
                <div className="text-brand-gold-light text-sm font-semibold tracking-wide uppercase mb-1">
                  {stat.label}
                </div>
                <div className="text-white/60 text-xs">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose The Career Campus */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative select-none">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-gold">
            The Golden Standard
          </h2>
          <h3 className="text-3xl sm:text-5xl font-serif font-bold text-white leading-tight">
            Why Dhanbad's Best Choose Us
          </h3>
          <p className="text-sm sm:text-base text-brand-gold-pale/70 max-w-xl mx-auto">
            Providing balanced learning metrics, robust micro-classroom sizes, and premium administrative mentoring setups since 2015.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyChoosePointers.map((item, idx) => (
            <div 
              key={idx}
              className="bg-brand-blue-royal/60 border border-brand-gold/10 hover:border-brand-gold/30 p-6 rounded-xl space-y-4 hover:translate-y-[-4px] transition-all duration-300 shadow-xl group"
            >
              <div className="p-3 bg-brand-gold/10 group-hover:bg-brand-gold/20 decoration-clone rounded-xl w-fit transition duration-300">
                {item.icon}
              </div>
              <h4 className="text-lg font-bold text-white group-hover:text-brand-gold-light transition duration-300">
                {item.title}
              </h4>
              <p className="text-sm text-white/70 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Course Highlights Segment */}
      <section className="py-20 bg-brand-blue-royal/40 border-y border-brand-gold/10 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
            <div className="space-y-3 text-left">
              <h2 className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                Comprehensive Syllabus Sets 2026-27
              </h2>
              <h3 className="text-3xl sm:text-5xl font-serif font-bold text-white">
                Our Specialized Programs
              </h3>
              <p className="text-sm text-brand-gold-pale/70 max-w-md">
                We bridge high school CBSE/ICSE certifications with state civil services examinations smoothly.
              </p>
            </div>
            <button
              onClick={() => setCurrentPage("courses")}
              className="px-6 py-3 bg-brand-gold-deep/20 text-brand-gold hover:bg-brand-gold text-brand-blue-dark border border-brand-gold/30 hover:border-transparent rounded-lg font-semibold text-xs tracking-wider uppercase transition-all duration-300 flex items-center gap-2 shrink-0 group"
            >
              Browse All Courses
              <ArrowRight size={14} className="group-hover:translate-x-1 duration-200" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Highlight Card 1 */}
            <div className="glass-panel rounded-2xl overflow-hidden hover:scale-[1.02] duration-300 flex flex-col justify-between">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1592066575517-58df903152f2?auto=format&fit=crop&q=80&w=800"
                  alt="UPSC Preparatory Classes"
                  className="w-full h-48 object-cover opacity-85"
                />
                <div className="p-6 space-y-3">
                  <span className="px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase bg-brand-gold/20 text-brand-gold border border-brand-gold/35 rounded-full">
                    Civil Services Wing
                  </span>
                  <h4 className="text-xl font-bold text-white font-serif">State Public Service Commission Prep</h4>
                  <p className="text-sm text-white/75 leading-relaxed">
                    Premium comprehensive tutoring targetting UPSC foundation benchmarks alongside direct BPSC & JPSC syllabus updates.
                  </p>
                </div>
              </div>
              <div className="p-6 border-t border-brand-gold/10">
                <button
                  onClick={() => setCurrentPage("courses")}
                  className="w-full text-center py-2.5 text-xs text-brand-gold-light hover:text-white font-semibold flex items-center justify-center gap-1.5 hover:underline"
                >
                  Explore UPSC/SPSC Curriculum →
                </button>
              </div>
            </div>

            {/* Highlight Card 2 */}
            <div className="glass-panel rounded-2xl overflow-hidden hover:scale-[1.02] duration-300 flex flex-col justify-between">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=800"
                  alt="Higher Secondary Boards Science"
                  className="w-full h-48 object-cover opacity-85"
                />
                <div className="p-6 space-y-3">
                  <span className="px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase bg-brand-gold/20 text-brand-gold border border-brand-gold/35 rounded-full">
                    Senior Secondary Track
                  </span>
                  <h4 className="text-xl font-bold text-white font-serif">Class XI & XII Master Program</h4>
                  <p className="text-sm text-white/75 leading-relaxed">
                    Dedicated streams for Science (Medical/Engineering foundations), Commerce (Finance & Accountancy), and Humanities/Arts.
                  </p>
                </div>
              </div>
              <div className="p-6 border-t border-brand-gold/10">
                <button
                  onClick={() => setCurrentPage("courses")}
                  className="w-full text-center py-2.5 text-xs text-brand-gold-light hover:text-white font-semibold flex items-center justify-center gap-1.5 hover:underline"
                >
                  Explore XI-XII Board Tracks →
                </button>
              </div>
            </div>

            {/* Highlight Card 3 */}
            <div className="glass-panel rounded-2xl overflow-hidden hover:scale-[1.02] duration-300 flex flex-col justify-between">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800"
                  alt="High School Board CBSE ICSE JAC"
                  className="w-full h-48 object-cover opacity-85"
                />
                <div className="p-6 space-y-3">
                  <span className="px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase bg-brand-gold/20 text-brand-gold border border-brand-gold/35 rounded-full">
                    Academic Foundation
                  </span>
                  <h4 className="text-xl font-bold text-white font-serif">Class I to X Board Excellence</h4>
                  <p className="text-sm text-white/75 leading-relaxed">
                    Nurturing cognitive logic and building unbeatable board exams habits with special reference to CBSE, ICSE, and JAC boards.
                  </p>
                </div>
              </div>
              <div className="p-6 border-t border-brand-gold/10">
                <button
                  onClick={() => setCurrentPage("courses")}
                  className="w-full text-center py-2.5 text-xs text-brand-gold-light hover:text-white font-semibold flex items-center justify-center gap-1.5 hover:underline"
                >
                  Explore Primary-X syllabus →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Teaser Carousel */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 select-none">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-gold">
            Student Feedback & Trust
          </h2>
          <h3 className="text-3xl sm:text-5xl font-serif font-bold text-white leading-tight">
            Alumni Success Stories
          </h3>
          <p className="text-sm text-brand-gold-pale/75 max-w-lg mx-auto">
            Listen directly to students who climbed to high authorities or topped district board directories with support from Chand Modak's mentoring team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {premiumTeaserReviews.map((student) => (
            <div
              key={student.id}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-brand-gold/25 relative flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} className="fill-brand-gold text-brand-gold" />
                  ))}
                </div>
                
                <p className="text-sm sm:text-base italic text-white/80 leading-relaxed">
                  "{student.feedback}"
                </p>
              </div>

              <div className="flex items-center gap-4 mt-6 pt-6 border-t border-white/10">
                <AchievementBadge id={student.id} exam={student.exam} className="w-12 h-12" />
                <div>
                  <h4 className="font-bold text-white text-sm sm:text-base">{student.name}</h4>
                  <p className="text-xs text-brand-gold font-semibold uppercase tracking-wider">{student.exam}</p>
                  <p className="text-[11px] text-white/50">{student.scoreOrRank}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => setCurrentPage("results")}
            className="px-6 py-3 bg-brand-blue-royal border border-brand-gold/30 hover:border-brand-gold text-brand-gold hover:text-white rounded-xl duration-300 text-xs uppercase tracking-widest font-semibold"
          >
            Review Full Performance Gallery & Rank Lists →
          </button>
        </div>
      </section>

      {/* Large Call-To-Action Campaign */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue-royal to-brand-blue-dark py-16 sm:py-20 select-none border-t border-brand-gold/10">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-gold/10 rounded-full blur-[100px]" />
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center space-y-8">
          <div className="w-16 h-16 bg-brand-gold/10 rounded-2xl flex items-center justify-center text-brand-gold mx-auto border border-brand-gold/30">
            <BookOpen size={32} className="animate-pulse" />
          </div>

          <div className="space-y-4">
            <h3 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
              Begin Your Journey to Excellence Today
            </h3>
            <p className="text-brand-gold-pale/80 text-sm sm:text-lg max-w-xl mx-auto leading-relaxed">
              Unlock personalized guidelines, daily practice booklets, and optimized counseling setups. Admissions currently open for the 2026-27 session.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto">
            <button
              onClick={() => setCurrentPage("admission")}
              className="w-full sm:w-auto px-8 py-4 bg-brand-gold hover:bg-brand-gold-light text-brand-blue-dark font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-transform hover:scale-105 duration-300 gold-gradient-bg"
            >
              Enroll In 4 Steps Now
            </button>
            <a
              href="mailto:modakchand6@gmail.com"
              className="w-full sm:w-auto px-8 py-4 bg-brand-blue-dark/80 hover:bg-brand-blue-slate text-white border border-brand-gold/20 font-semibold text-xs uppercase tracking-wider rounded-xl duration-300"
            >
              Email For Enquiries
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
