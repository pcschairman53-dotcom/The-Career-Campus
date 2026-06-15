import { Course, Achievement, StatItem } from "./types";

export const STATS: StatItem[] = [
  {
    number: "10+",
    label: "Years of Legacy",
    description: "Guiding future leaders towards excellence since 2015",
    icon: "Award"
  },
  {
    number: "5,000+",
    label: "Success Stories",
    description: "Students who successfully unlocked their dream careers",
    icon: "Users"
  },
  {
    number: "45+",
    label: "Expert Mentors",
    description: "Highly experienced academicians & former civil servants",
    icon: "GraduationCap"
  },
  {
    number: "98.4%",
    label: "Board Success Rate",
    description: "Consistent exceptional academic performances every year",
    icon: "TrendingUp"
  }
];

export const COURSES: Course[] = [
  {
    id: "academic-junior",
    title: "Class I to X Foundation Program",
    category: "academic",
    grades: ["Class I", "Class II", "Class III", "Class IV", "Class V", "Class VI", "Class VII", "Class VIII", "Class IX", "Class X"],
    boards: ["CBSE", "ICSE", "JAC"],
    specs: ["Mathematics", "Science", "SST", "English", "Sanskrit/Hindi", "Logical Reasoning"],
    description: "A meticulously crafted foundation curriculum designed to build absolute concept clarity, critical thinking, and structured studying patterns for board preparations and scholarship tests.",
    features: [
      "Rigorous concept building modules for Science and Maths",
      "Regular weekly chapter mock tests with descriptive evaluation",
      "Special focus on Mental Ability and verbal/non-verbal reasoning",
      "Doubt clearing sessions with personal mentorship after classes",
      "Monthly performance appraisal meetings with parents"
    ],
    benefits: [
      "Secures flawless marks in school & final board examinations",
      "Establishes a solid groundwork for future JEE/NEET/Olympiad prep",
      "Enhances cognitive skills, problem-solving, and general analytical aptitude"
    ],
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "academic-senior-science",
    title: "Class XI & XII Integrated Science Program",
    category: "academic",
    grades: ["Class XI (Science)", "Class XII (Science)"],
    boards: ["CBSE", "ICSE", "JAC"],
    specs: ["Physics", "Chemistry", "Mathematics", "Biology", "Computer Science"],
    description: "Advanced learning structure specialized for Science stream students, seamlessly integrating school board preparation with JEE Main/Advanced and NEET foundation material.",
    features: [
      "Interactive 3D visualizations, practical analogies and laboratory support",
      "Daily Practice Problems (DPPs) with video analysis keys",
      "Subject-wise highly researched study material matching the latest NCERT/Board patterns",
      "Mock board test series with board examiners' custom correction standards",
      "Formative testing for engineering and medical entrance pathways"
    ],
    benefits: [
      "Targeting and achieving 95%+ in boards while unlocking premier colleges",
      "Advanced grip over analytical theories and derivations",
      "Builds robust self-study routines, time management, and examination stamina"
    ],
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "academic-senior-commerce",
    title: "Class XI & XII Commerce Masterclass",
    category: "academic",
    grades: ["Class XI (Commerce)", "Class XII (Commerce)"],
    boards: ["CBSE", "ICSE", "JAC"],
    specs: ["Accountancy", "Business Studies", "Economics", "Entrepreneurship", "Applied Mathematics"],
    description: "Build financial literacy and commercial acumen. Our course provides step-by-step guidance on accountancy principles, monetary theories, and micro/macroeconomic dynamics.",
    features: [
      "Comprehensive numeric and ledger assignments in Accountancy",
      "Case studies tracking corporate strategies and financial markets",
      "Real-world business setups and startup incubation theories",
      "Answer-presentation optimization classes to maximize Board scores",
      "Exclusive mock examinations modeled on the latest curriculum updates"
    ],
    benefits: [
      "Excellent grades in Senior School Board Commerce examinations",
      "A head-start in CA/CS/CMA foundation tracks",
      "Pragmatic understanding of commercial taxation, banking, and global trade"
    ],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "academic-senior-arts",
    title: "Class XI & XII Humanties/Arts Program",
    category: "academic",
    grades: ["Class XI (Arts)", "Class XII (Arts)"],
    boards: ["CBSE", "ICSE", "JAC"],
    specs: ["History", "Geography", "Political Science", "Economics", "Sociology", "Psychology"],
    description: "An intellectually elevating program targeting rich textual comprehension and critical analysis, serving both as board preparation and baseline training for civil service pursuits.",
    features: [
      "Visual timeline-based historical teaching structures",
      "Detailed map-pointing drills and graphical economic projections",
      "Analytical essay writing workshops to perfect board answers",
      "Weekly answer evaluations and high-quality study booklets",
      "Special counseling and career path mentoring for humanities graduates"
    ],
    benefits: [
      "Elite performance in Humanities Board exams with rich expression",
      "Extremely solid foundation for UPSC, State Civil Services, and Law (CLAT)",
      "Develops broad perspectives, social awareness, and rich articulation skills"
    ],
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "comp-civil-services",
    title: "UPSC & BPSC/JPSC Civil Services Program",
    category: "competitive",
    specs: ["General Studies (Prelims + Mains)", "CSAT Aptitude Training", "Optional Subjects", "Answer Writing & Mock Interview Prep"],
    description: "Our flagship programs training civil services aspirants in Dhanbad. Led by specialized educators, our system breaks down current affairs, history, polity, geography, and GS paper writing.",
    features: [
      "Daily current affairs synthesis briefs with weekly consolidation notes",
      "Dedicated UPSC/State PSC Answer Writing Practice (AWP) sessions",
      "Bespoke Mains mock series with multi-layered corrections",
      "Bilingual instruction modules (Hindi & English medium coverage)",
      "Strict tracking of BPSC & JPSC syllabus changes & state-specific bulletins"
    ],
    benefits: [
      "Equips candidates to navigate both Prelims and Mains criteria successfully",
      "Builds deep analytical, bureaucratic thinking and public administration perspectives",
      "Unmatched preparation directly under Dhanbad's elite coaching faculty"
    ],
    image: "https://images.unsplash.com/photo-1592066575517-58df903152f2?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "comp-ssc-gov",
    title: "SSC (CGL, CHSL, GD) & Railway Exam Prep",
    category: "competitive",
    specs: ["Quantitative Aptitude", "General Intelligence & Reasoning", "General Awareness", "English Language & Comprehension"],
    description: "Fast-track, high-potency syllabus training designed to crack the challenging speed and accuracy requirements of SSC and RRB recruitment exams.",
    features: [
      "Vast repository of Quantitative aptitude shortcut formulas and speed hacks",
      "Detailed daily speed tests mimicking real computer-based examination conditions",
      "Latest general awareness compilations and historical questions banks",
      "Personalized mentorship mapping to direct, secure vacancy selections",
      "Separate problem-solver clinics open 12 hours a day"
    ],
    benefits: [
      "Unlocks central and state government jobs with top national rankings",
      "Drastically boosts calculation rates and shortcut recall under pressure",
      "Covers 100% of standard algebraic, verbal reasoning, and grammatical syllabi"
    ],
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "comp-banking",
    title: "Banking (IBPS PO, Clerk, SBI PO) Elite Course",
    category: "competitive",
    specs: ["Data Interpretation & Analysis", "Banking Awareness", "Reasoning Ability", "English for Finance Competitions"],
    description: "A specialized training program designed to prepare commerce graduates and other aspirants for the rigorous banking career screening exams.",
    features: [
      "Immersive instruction on Complex Data Interpretation (DI) tables and caselets",
      "Detailed mock examinations following both preliminary and main standards",
      "Dynamic updates in monetary policy, banking norms, and financial trends",
      "Descriptive english tests layout training with precise essay templates",
      "Interactive mock interviews led by retired banking managers"
    ],
    benefits: [
      "Flawless readiness for SBI PO, IBPS PO, and regional bank recruitment",
      "Highly developed capability to analyze spreadsheets, probability, and logs",
      "High-speed reasoning accuracy to dominate highly competitive sectional cutoffs"
    ],
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=800"
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-1",
    name: "Aman Shrivastav",
    exam: "JPSC Civil Services",
    scoreOrRank: "Rank 14 (Deputy Collector)",
    year: "Success Story - 2024",
    feedback: "The dedicated answer writing evaluations at THE CAREER CAMPUS completely refined my Mains performance. Modak Sir's regular feedback kept me highly motivated through the journey.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    tag: "Civil Servant"
  },
  {
    id: "ach-2",
    name: "Sweety Kumari",
    exam: "CBSE XII Boards (Science)",
    scoreOrRank: "98.2% (Dhanbad Topper)",
    year: "Academic Class of 2025",
    feedback: "The Integrated Science batch was a blessing. I solved board derivations perfectly and cleared my JEE concepts. The doubt session with faculty made learning feel super customized and exciting!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    tag: "Board Topper"
  },
  {
    id: "ach-3",
    name: "Vikram Sen",
    exam: "SSC CGL Exam",
    scoreOrRank: "Assistant Section Officer (ASO)",
    year: "Recruitment Class of 2024",
    feedback: "The shortcut formulas and rigorous speed mocks made the major difference. I raised my quant score from 68% in trial mocks to 95% in the actual computer test. Absolutely recommended!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    tag: "Central Gov Selection"
  },
  {
    id: "ach-4",
    name: "Rahul Modak",
    exam: "JAC XII Commerce",
    scoreOrRank: "96.4% (District Rank 3)",
    year: "Academic Class of 2025",
    feedback: "Accountancy felt effortless under the teaching methods here. The case study assignments were simple, practical, and incredibly high-yield for standard school board formats.",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200",
    tag: "State Board Ranker"
  },
  {
    id: "ach-5",
    name: "Nisha Hansda",
    exam: "BPSC Prelims & Mains",
    scoreOrRank: "Rank 42 (Revenue Officer)",
    year: "Success Story - 2024",
    feedback: "The state-specific study manuals compiled by Career Campus Dhanbad are unmatched. Standard JPSC/BPSC historical trivia maps were completely simplified. It's the best hub in Dhanbad.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    tag: "State Civil Authority"
  },
  {
    id: "ach-6",
    name: "Aniket Mahto",
    exam: "SBI PO Recruitment",
    scoreOrRank: "Probationary Officer Selection",
    year: "Recruitment Class of 2025",
    feedback: "The mock interviews conducted by the panel of retired bank experts transformed my confidence. The intense Data Interpretation training took away any examination fright.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200",
    tag: "Public Sector Banker"
  }
];

export const TIMELINE = [
  {
    year: "2015",
    title: "The Genesis",
    description: "THE CAREER CAMPUS is founded by Chand Modak in Dhanbad with just two small study batches, focusing primarily on Board Exam excellence."
  },
  {
    year: "2018",
    title: "Competitive Wing Launch",
    description: "Expanded our campus layout and introduced state-of-the-art test preparatory material for SSC, Railways, and Banking competitions."
  },
  {
    year: "2021",
    title: "Administrative Excellence",
    description: "Started the dedicated UPSC, BPSC, and JPSC civil services cells, bringing premium specialized educators from Delhi and Patna."
  },
  {
    year: "2024",
    title: "Dhanbad's Premier Benchmark",
    description: "Achieved the historic record of over 20+ government recruits and multiple board toppers of CBSE and JAC in a single academic cycle."
  },
  {
    year: "2026",
    title: "Digital & Modern Classrooms",
    description: "Pioneered integrated digital learning dashboards, persistent student analytics, and direct admissions support pipelines to keep education modern, responsive, and student-first."
  }
];
