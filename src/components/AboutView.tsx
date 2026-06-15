import { TIMELINE } from "../data";
import { Award, Compass, Heart, BookOpen, Star, Mail, Phone, MapPin, CheckCircle, ShieldCheck } from "lucide-react";

export default function AboutView() {
  const coreValues = [
    {
      title: "Our Mission",
      description: "To cultivate absolute clarity in academics and empower competitive exam aspirants in Dhanbad with premium, strategy-molded educational pathways, maximizing administrative scores.",
      icon: <Compass className="w-8 h-8 text-brand-gold" />
    },
    {
      title: "Our Vision",
      description: "To become the absolute benchmark of academic growth in Jharkhand, bringing premier national learning strategies down to affordable, accessible, and structured local centers.",
      icon: <Award className="w-8 h-8 text-brand-gold" />
    },
    {
      title: "Our Core Ethos",
      description: "We work according to our brand tagline: 'The Way You Like'. We customize learning pace, personal evaluations, and testing schedules around each unique student's capacity and mindset.",
      icon: <Heart className="w-8 h-8 text-brand-gold" />
    }
  ];



  return (
    <div className="bg-brand-blue-dark relative overflow-hidden text-white">
      {/* Background radial highlight */}
      <div className="absolute top-24 left-1/4 w-[400px] h-[400px] bg-brand-gold/5 rounded-full blur-[120px]" />

      {/* Hero Segment */}
      <section className="relative py-16 sm:py-24 border-b border-brand-gold/10 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-gold">
            A Legacy built on Academic trust
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight">
            Who We Are
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-brand-gold-pale/80 leading-relaxed">
            THE CAREER CAMPUS is leading academic development in Jharkhand, delivering structured classroom preparations for state administration civil service exams and board championships.
          </p>
        </div>
      </section>

      {/* Main Introduction Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-gold select-none">
              Institutional Heritage
            </h2>
            <h3 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight">
              A Decade of Inspiring Minds & Winning Careers
            </h3>
            
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Established in 2015 by eminent educator <strong>Chand Modak</strong>, THE CAREER CAMPUS represents a modern, strategy-driven ecosystem that values depth over superficial coverage. In a competitive domain where rote learning dominates, we introduce strict concept analysis, customized worksheets, and continuous progress audits of our students.
            </p>
            
            <p className="text-sm text-white/70 leading-relaxed">
              Our campus features comprehensive modules for the CBSE, ICSE, and JAC school board lines from Class I through XII. Simultaneously, our advanced competitive programs prepare graduates and enthusiasts for central examinations (SSC, Railway, and Bank) and elite state services including UPSC, BPSC, and JPSC preparations.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 select-none">
              <div className="p-4 bg-brand-blue-royal border border-brand-gold/10 rounded-xl">
                <p className="text-2xl font-extrabold text-brand-gold">100%</p>
                <p className="text-xs text-white/60">Syllabus Completion Guarantee</p>
              </div>
              <div className="p-4 bg-brand-blue-royal border border-brand-gold/10 rounded-xl">
                <p className="text-2xl font-extrabold text-brand-gold">1-to-1</p>
                <p className="text-xs text-white/60">Mental Aptitude Counseling</p>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Styled border decoration for a premium feel */}
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-brand-gold" />
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-brand-gold" />
            
            <img
              src="https://images.unsplash.com/photo-1610484826967-09c5720778c7?auto=format&fit=crop&q=80&w=800"
              alt="Institute Classroom Infrastructure - The Career Campus"
              className="w-full h-[380px] object-cover rounded-xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Mission Vision & Ethos Grid */}
      <section className="py-20 bg-brand-blue-royal/30 border-y border-brand-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((value, idx) => (
            <div 
              key={idx}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-brand-gold/15 space-y-4 hover:border-brand-gold/40 transition duration-300"
            >
              <div className="p-3 bg-brand-gold/10 rounded-xl w-fit">
                {value.icon}
              </div>
              <h4 className="text-xl font-bold text-white font-serif">{value.title}</h4>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Founder & Director Profile */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-brand-gold/20 bg-gradient-to-br from-brand-blue-royal via-brand-blue-dark to-brand-blue-dark">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Premium Text-Based Profile Panel */}
            <div className="lg:col-span-5 bg-brand-blue-dark/50 border border-brand-gold/20 rounded-2xl p-6 sm:p-8 space-y-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              {/* Decorative corners for a premium feel */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-brand-gold/40" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-brand-gold/40" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-brand-gold/40" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-brand-gold/40" />
              
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold text-brand-gold uppercase tracking-widest block mb-2">
                    Founder & Director
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-bold font-serif text-white tracking-tight mb-2">
                    Chand Modak
                  </h3>
                  <p className="text-sm font-semibold text-brand-gold tracking-widest uppercase">
                    THE CAREER CAMPUS
                  </p>
                  <p className="text-xs text-white/50 tracking-wider mt-1">
                    Established 2015
                  </p>
                </div>
              </div>

              <div className="border-t border-brand-gold/15 pt-6 space-y-4 text-xs">
                <div className="space-y-1">
                  <span className="text-[10px] lg:text-xs text-brand-gold font-bold uppercase tracking-widest block">
                    Phone:
                  </span>
                  <a href="tel:+918507448779" className="text-sm sm:text-base font-semibold text-white hover:text-brand-gold underline decoration-brand-gold/30 underline-offset-4 transition">
                    +91 85074 48779
                  </a>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] lg:text-xs text-brand-gold font-bold uppercase tracking-widest block">
                    Email:
                  </span>
                  <a href="mailto:modakchand6@gmail.com" className="text-sm sm:text-base font-semibold text-white hover:text-brand-gold underline decoration-brand-gold/30 underline-offset-4 transition">
                    modakchand6@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Founder's message */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold text-brand-gold h-fit uppercase tracking-widest block">
                Director's Custom Address
              </span>
              <h4 className="text-2xl sm:text-4.5xl font-serif font-bold text-white leading-tight">
                "Our target is education driven with extreme passion, care and structure."
              </h4>
              
              <div className="space-y-4 text-sm text-white/75 leading-relaxed">
                <p>
                  Welcome to <strong>THE CAREER CAMPUS</strong>. When we laid down our initial foundation stone in 2015, we set out a single simple mission: to deliver real educational satisfaction that maps to the unique capabilities of our students. Our registered tagline, <em>'The Way You Like'</em>, is not a simple marketing statement—it is our absolute educational guideline.
                </p>
                <p>
                  Whether you are a parents seeking strong standard curriculum support for a Class I-X child, a senior secondary student in Science, Commerce or Arts streams preparing for board tests, or an ambitious civil services aspirant targeting the UPSC, BPSC or JPSC ranks—our system has custom batches, interactive booklets, and expert feedback frameworks centered around you.
                </p>
                <p>
                  As the Director, I personally make sure the quality of study materials remains highest. We don't simply teach; we mentor. That is why we maintain strict batch thresholds, allowing personalized oversight for every individual. We invite you to visit our Dhanbad campus, take part in counseling, and discover how we can shape your educational pathways.
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold bg-brand-gold/10 px-4 py-2 rounded-lg border border-brand-gold/30 w-fit">
                  <ShieldCheck size={16} />
                  <span>Verified Dhanbad Expert Educator Panel</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Strategic Offerings Panel */}
      <section className="py-20 bg-brand-blue-royal/20 border-t border-brand-gold/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
              Core Deliverables
            </span>
            <h3 className="text-2xl sm:text-4xl font-serif font-bold text-white">
              Syllabus Coverage & Academic Focus
            </h3>
            <p className="text-sm text-brand-gold-pale/75 max-w-lg mx-auto">
              Our comprehensive system of custom-paced school board curriculum and high-yield competitive examinations preparations.
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-brand-gold/20 bg-gradient-to-br from-brand-blue-royal to-brand-blue-dark shadow-2xl relative overflow-hidden">
            {/* Corner highlights for premium borders */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-brand-gold/40" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-brand-gold/40" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-brand-gold/40" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-brand-gold/40" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-12 max-w-2xl mx-auto">
              {[
                "Classes I to XII",
                "UPSC Preparation",
                "JPSC Preparation",
                "BPSC Preparation",
                "SSC Preparation",
                "Banking Preparation",
                "Railway Preparation",
                "Weekly Mock Tests",
                "Career Guidance",
                "Personal Mentorship"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3.5 select-none py-0.5">
                  <span className="text-brand-gold text-lg font-bold">✓</span>
                  <span className="text-white text-base font-semibold tracking-wide">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-gold">
            Honored milestones
          </h2>
          <h3 className="text-2xl sm:text-4xl font-serif font-bold text-white">
            Our Journey of Excellence
          </h3>
          <p className="text-sm text-brand-gold-pale/75 max-w-lg mx-auto">
            Charting our trajectory from a humble startup class to building Dhanbad's leading corporate coaching facility.
          </p>
        </div>

        <div className="relative border-l-2 border-brand-gold/30 max-w-3xl mx-auto pl-6 sm:pl-10 space-y-12">
          {TIMELINE.map((evt, idx) => (
            <div key={idx} className="relative group">
              {/* Highlight Circle on the line */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1 w-4 h-4 rounded-full bg-brand-gold border-4 border-brand-blue-dark group-hover:scale-125 transition duration-200" />
              
              <div className="space-y-2">
                <span className="inline-block px-2.5 py-0.5 bg-brand-gold text-brand-blue-dark font-extrabold text-xs rounded-md shadow">
                  {evt.year}
                </span>
                <h4 className="text-lg sm:text-xl font-bold text-white font-serif group-hover:text-brand-gold-light transition">
                  {evt.title}
                </h4>
                <p className="text-sm text-white/70 leading-relaxed">
                  {evt.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
