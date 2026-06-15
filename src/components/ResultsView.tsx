import { ACHIEVEMENTS } from "../data";
import { Star, Trophy, Award, TrendingUp, CheckCircle, Quote, Medal, Sparkles } from "lucide-react";
import AchievementBadge from "./AchievementBadge";

export default function ResultsView() {
  // Categorize selections dynamically
  const competitiveAdmissions = ACHIEVEMENTS.filter(a => a.tag === "Civil Servant" || a.tag === "Central Gov Selection" || a.tag === "State Civil Authority" || a.tag === "Public Sector Banker");
  const academicToppers = ACHIEVEMENTS.filter(a => a.tag === "Board Topper" || a.tag === "State Board Ranker");

  const highlightStats = [
    {
      title: "Active Govt selections",
      count: "120+",
      sub: "UPSC, JPSC, BPSC, SSC & Railways selections since 2015"
    },
    {
      title: "Board score average",
      count: "92.4%",
      sub: "Aggregated average terminal score of past 500 science/commerce scholars"
    },
    {
      title: "Dhanbad Board Toppers",
      count: "18",
      sub: "Students earning ranks in the top 3 of the district lists"
    }
  ];

  return (
    <div className="bg-brand-blue-dark min-h-screen text-white relative">
      {/* Background radial effects */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-brand-gold/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        
        {/* Header Block */}
        <div className="text-center space-y-4 mb-16 select-none">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold flex items-center justify-center gap-1.5">
            <Trophy size={14} className="text-brand-gold" />
            The Career Campus Wall of Honor
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight leading-tight">
            Our Results & <br />
            <span className="gold-gradient-text font-sans font-extrabold block mt-2">
              Success Stories
            </span>
          </h1>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-brand-gold-pale/80 font-medium">
            Read inspiring feedback from students who transformed their focus under Director Chand Modak's mentoring style to build elite administrative careers.
          </p>
        </div>

        {/* Motivational Stats Box */}
        <section className="mb-20 select-none">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlightStats.map((stat, idx) => (
              <div 
                key={idx}
                className="glass-panel p-6 sm:p-8 rounded-2xl border border-brand-gold/15 text-center relative overflow-hidden"
              >
                {/* Decorative crown background icon */}
                <div className="absolute -top-4 -right-4 text-white/5 font-sans font-extrabold text-7xl select-none">
                  0{idx+1}
                </div>
                <Trophy className="mx-auto text-brand-gold mb-3 animate-float" size={28} />
                <h4 className="text-3xl sm:text-4xl font-extrabold gold-gradient-text">
                  {stat.count}
                </h4>
                <p className="text-sm font-semibold uppercase tracking-wider text-white mt-1">
                  {stat.title}
                </p>
                <p className="text-xs text-white/60 leading-normal max-w-xs mx-auto mt-2">
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic Competitive Ranks Column */}
        <section className="space-y-8 mb-20">
          <div className="flex items-center gap-3.5 border-b border-brand-gold/20 pb-4 select-none">
            <div className="p-2 bg-brand-gold/10 rounded-lg border border-brand-gold/25 text-brand-gold">
              <Medal size={22} className="text-brand-gold" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-white">Competitive Exam Ranks & Selections</h2>
              <p className="text-xs text-brand-gold-light tracking-wide uppercase font-semibold">UPSC / JPSC / BPSC / SSC / BANKING SECURED CREDENTIALS</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {competitiveAdmissions.map((student) => (
              <div
                key={student.id}
                className="glass-panel rounded-2xl border border-brand-gold/20 p-6 sm:p-8 flex flex-col justify-between hover:border-brand-gold/35 hover:scale-[1.01] duration-300 relative bg-gradient-to-br from-brand-blue-slate/80 to-brand-blue-royal/60"
              >
                {/* Visual quote accent */}
                <Quote className="absolute top-6 right-6 text-brand-gold/10 w-16 h-16 pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  {/* Badge tag for selection type */}
                  <span className="px-2.5 py-1 text-[9px] font-bold tracking-wider uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 rounded">
                    Selected: {student.tag}
                  </span>

                  <h3 className="text-lg sm:text-xl font-bold text-white font-serif pt-1">
                    "{student.feedback}"
                  </h3>
                </div>

                <div className="flex items-center gap-4 mt-6 pt-6 border-t border-white/10 relative z-10 select-none">
                  <AchievementBadge id={student.id} exam={student.exam} className="w-14 h-14" />
                  <div>
                    <h4 className="font-extrabold text-white text-base leading-snug">{student.name}</h4>
                    <p className="text-xs text-brand-gold-light font-bold uppercase tracking-wider">{student.exam}</p>
                    <p className="text-[11px] font-medium text-white/50">{student.scoreOrRank}</p>
                    <p className="text-[10px] text-white/45 italic">{student.year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Academic Toppers Segment */}
        <section className="space-y-8">
          <div className="flex items-center gap-3.5 border-b border-brand-gold/20 pb-4 select-none">
            <div className="p-2 bg-brand-gold/10 rounded-lg border border-brand-gold/25 text-brand-gold">
              <Award size={22} className="text-brand-gold animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-white">Board Toppers (Class X & XII)</h2>
              <p className="text-xs text-brand-gold-light tracking-wide uppercase font-semibold">HONORING HIGHER SECONDARY OUTSTANDING SCORES — CBSE & JAC</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {academicToppers.map((student) => (
              <div
                key={student.id}
                className="glass-panel rounded-2xl border border-brand-gold/20 p-6 sm:p-8 flex flex-col justify-between hover:border-brand-gold/35 hover:scale-[1.01] duration-300 relative bg-gradient-to-br from-brand-blue-slate/80 to-brand-blue-royal/60"
              >
                {/* Quote details */}
                <Quote className="absolute top-6 right-6 text-brand-gold/10 w-16 h-16 pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  <span className="px-2.5 py-1 text-[9px] font-bold tracking-wider uppercase bg-brand-gold/20 text-brand-gold-light border border-brand-gold/30 rounded">
                    School Board Category
                  </span>

                  <h3 className="text-lg sm:text-xl font-bold text-white font-serif pt-1">
                    "{student.feedback}"
                  </h3>
                </div>

                <div className="flex items-center gap-4 mt-6 pt-6 border-t border-white/10 relative z-10 select-none">
                  <AchievementBadge id={student.id} exam={student.exam} className="w-14 h-14" />
                  <div>
                    <h4 className="font-extrabold text-white text-base leading-snug">{student.name}</h4>
                    <p className="text-xs text-brand-gold-light font-bold uppercase tracking-wider">{student.exam}</p>
                    <p className="text-[11px] font-medium text-white/50">{student.scoreOrRank}</p>
                    <p className="text-[10px] text-white/45 italic">{student.year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Motivational Quote banner below page */}
        <section className="mt-24 text-center max-w-2xl mx-auto space-y-4 select-none">
          <Sparkles className="mx-auto text-brand-gold" size={32} />
          <h4 className="text-lg sm:text-2xl font-serif italic text-white/95 leading-relaxed">
            "Your marks are not simply numbers, they are steps leading down your favorite workspace. Build those steps with absolute passion here."
          </h4>
          <p className="text-xs text-brand-gold uppercase tracking-widest font-extrabold">
            — Chand Modak, Founder & Director THE CAREER CAMPUS
          </p>
        </section>

      </div>
    </div>
  );
}
