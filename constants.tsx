import React from 'react';
import { 
  Shield, Clock, Medal, AlertTriangle, Layers, BookOpen, 
  UserCheck, Building2, Scale, Users, Briefcase, GraduationCap,
  CheckCircle2, Video, FileText, HelpCircle, LayoutDashboard,
  Award, Lock, Zap, Globe, Search, ShieldCheck, FileSearch
} from 'lucide-react';

export const APP_CONTENT = {
  hero: {
    heading: "Become CIPP/E Exam-Ready in the Next 30 Days",
    subhead: "Daily lessons, clear explanations, 10 full-length mocks, 6 months access.",
    price: "₹4,999",
    originalPrice: "₹49,999",
    features: [
      { icon: <Shield className="w-5 h-5" />, text: "Safe Checkout" },
      { icon: <Clock className="w-5 h-5" />, text: "6 Months Access" },
      { icon: <Medal className="w-5 h-5" />, text: "Exam-Ready" },
    ]
  },
  painPoints: [
    {
      icon: <AlertTriangle className="w-6 h-6 text-red-500" />,
      title: "Information Overload",
      text: "The official textbook is dense and hard to digest alone."
    },
    {
      icon: <Clock className="w-6 h-6 text-orange-500" />,
      title: "Lack of Structure",
      text: "Most students waste weeks figuring out what to study first."
    },
    {
      icon: <Layers className="w-6 h-6 text-brand-blue" />,
      title: "Theory vs. Practice",
      text: "Knowing the GDPR text isn't enough; you need to know how to apply it."
    }
  ],
  audience: [
    { icon: <Shield className="w-6 h-6 text-brand-blue" />, title: "IT & Cybersecurity", desc: "Professionals securing data" },
    { icon: <Building2 className="w-6 h-6 text-brand-blue" />, title: "Compliance & Risk", desc: "Managing regulatory frameworks" },
    { icon: <Scale className="w-6 h-6 text-brand-blue" />, title: "Legal & Paralegal", desc: "Lawyers moving into privacy" },
    { icon: <Users className="w-6 h-6 text-brand-blue" />, title: "HR & Operations", desc: "Handling employee data" },
    { icon: <Briefcase className="w-6 h-6 text-brand-blue" />, title: "Audit & Consulting", desc: "Advising on data protection" },
    { icon: <GraduationCap className="w-6 h-6 text-brand-blue" />, title: "Career Switchers", desc: "Beginners transitioning to privacy" },
  ],
  outcomes: [
    "Master GDPR Principles & Lawful Bases",
    "Understand Cross-Border Data Transfers",
    "Navigate Rights of Data Subjects",
    "Implement Compliance Frameworks",
    "Handle Data Breaches & Notifications",
    "Conduct DPIAs Effectively",
    "Prepare for the CIPP/E Exam Format",
    "Apply Privacy Concepts to Real Scenarios"
  ],
  deliverables: [
    { title: "Daily Learning Roadmap", icon: <LayoutDashboard className="w-5 h-5" />, desc: "Step-by-step 30-day plan." },
    { title: "Videos + Notes + Decks", icon: <Video className="w-5 h-5" />, desc: "Comprehensive multimedia content." },
    { title: "10 Full-Length Mocks", icon: <CheckCircle2 className="w-5 h-5" />, desc: "Exam-simulation practice tests." },
    { title: "Ask Doubts Anytime", icon: <HelpCircle className="w-5 h-5" />, desc: "Direct access to instructors." },
    { title: "Practical Use-Cases", icon: <Briefcase className="w-5 h-5" />, desc: "Real-world application examples." },
    { title: "6 Months Access", icon: <Clock className="w-5 h-5" />, desc: "Revisit material whenever needed." },
  ],
  bonuses: [
    { 
      title: "GDPR Cross-Border Transfers", 
      icon: <Globe className="w-8 h-8 text-purple-600" />,
      bullets: ["SCCs explained", "Transfer Impact Assessments", "Derogations"]
    },
    { 
      title: "Data Breach Investigation", 
      icon: <Search className="w-8 h-8 text-purple-600" />,
      bullets: ["Incident Response Plans", "Notification Timelines", "Root Cause Analysis"]
    },
    { 
      title: "Privacy Governance Framework", 
      icon: <ShieldCheck className="w-8 h-8 text-purple-600" />,
      bullets: ["Building a privacy office", "Stakeholder management", "Policy templates"]
    },
    { 
      title: "DPIA Professional Training", 
      icon: <FileText className="w-8 h-8 text-purple-600" />,
      bullets: ["Screening checklists", "Risk assessment matrix", "Mitigation strategies"]
    },
    { 
      title: "Data Privacy Audit Guide", 
      icon: <FileSearch className="w-8 h-8 text-purple-600" />,
      bullets: ["Audit scope definition", "Evidence collection", "Reporting findings"]
    }
  ],
  testimonials: [
    {
      name: "Sarah Jenkins",
      role: "Legal Counsel",
      text: "The roadmap was a game changer. I passed on my first attempt with a score of 85%.",
      image: "https://picsum.photos/100/100?random=1"
    },
    {
      name: "Michael Chen",
      role: "IT Security Manager",
      text: "The mock exams are harder than the real thing, which made the actual exam feel like a breeze.",
      image: "https://picsum.photos/100/100?random=2"
    },
    {
      name: "Priya Patel",
      role: "Compliance Officer",
      text: "I was overwhelmed by the official book. This course broke it down into manageable daily chunks.",
      image: "https://picsum.photos/100/100?random=3"
    }
  ],
  faq: [
    { q: "Is this course updated for the latest exam syllabus?", a: "Yes, we update our materials immediately whenever the IAPP updates the CIPP/E Body of Knowledge." },
    { q: "How long do I have access to the course?", a: "You have 6 months of unrestricted access to all videos, notes, and mock exams." },
    { q: "What if I fail the exam?", a: "While our students have a high pass rate, if you don't pass, reach out to us. We'll help you analyze your weak areas and extend access if needed." },
    { q: "Can I access this on mobile?", a: "Absolutely. Our platform is fully responsive so you can study on the go." },
    { q: "Is the certification included in the price?", a: "No, the exam fee is paid directly to IAPP. This course is a preparation masterclass." }
  ]
};