export interface Lead {
  id: string;
  studentName: string;
  parentName: string;
  mobileNumber: string;
  email: string;
  gradeClass: string;
  courseInterested: string;
  status: "New Lead" | "Contacted" | "Interested" | "Admission Completed";
  dateAdded: string;
  notes?: string;
}

export type PageId = "home" | "about" | "courses" | "results" | "admission" | "contact" | "admin";

export interface Course {
  id: string;
  title: string;
  category: "academic" | "competitive";
  grades?: string[];
  boards?: string[];
  specs?: string[];
  description: string;
  features: string[];
  benefits: string[];
  image: string;
}

export interface Achievement {
  id: string;
  name: string;
  exam: string;
  scoreOrRank: string;
  year: string;
  feedback: string;
  avatar: string;
  tag: string;
}

export interface StatItem {
  number: string;
  label: string;
  description: string;
  icon: string;
}
