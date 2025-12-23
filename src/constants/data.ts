// Navigation menu configuration
export const NAV_MENU = [
  {
    name: "Programs",
    url: "/",
    isActive: false,
    isHighlight: false,
  },
  {
    name: "About Muskan",
    url: "/about",
    isActive: false,
    isHighlight: false,
  },
  {
    name: "Results",
    url: "/results",
    isActive: false,
    isHighlight: false,
  },
  {
    name: "Contact",
    url: "/contact",
    isActive: false,
    isHighlight: false,
  },
  {
    name: "Book Free Demo",
    url: "/contact",
    isActive: false,
    isHighlight: true,
  },
];

// Program tiers - Math Programs
export const PROGRAM_TIERS = [
  {
    id: 1,
    title: "Abacus Training",
    icon: "🧮",
    ageRange: "Ages 5–12",
    duration: "8 months",
    description: "Lightning-fast calculation & brain development",
    color: "from-pink-300 to-pink-500",
    features: ["Speed calculation", "Mental development", "Confidence building"],
  },
  {
    id: 2,
    title: "Vedic Mathematics",
    icon: "✨",
    ageRange: "Ages 8–15",
    duration: "6 months",
    description: "Ancient Indian techniques for speed math",
    color: "from-purple-300 to-purple-500",
    highlight: true,
    features: ["Fast computation", "Ancient techniques", "Problem solving"],
  },
  {
    id: 3,
    title: "Mental Math",
    icon: "🧠",
    ageRange: "Ages 6–14",
    duration: "4 months",
    description: "Strong mental calculation without paper",
    color: "from-blue-300 to-blue-500",
    features: ["No calculator needed", "Quick thinking", "Brain training"],
  },
  {
    id: 4,
    title: "Conceptual Math",
    icon: "📐",
    ageRange: "Ages 7–16",
    duration: "10 months",
    description: "Deep understanding over memorization",
    color: "from-cyan-300 to-cyan-500",
    features: ["Deep learning", "Real-world application", "Foundation building"],
  },
];

// Team members
export const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Muskan Sharma",
    role: "Founder & Head Instructor",
    bio: "15+ years of experience in mathematics education. Passionate about making math accessible and fun for all students.",
    image: "MS",
    achievements: ["M.Sc. Mathematics", "Educational Excellence Award", "10K+ Students Taught"],
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    role: "Senior Math Coach",
    bio: "Expert in competitive exam preparation. Specializes in olympiad and entrance exam strategies.",
    image: "RK",
    achievements: ["B.Tech IIT", "Coaching Expert", "500+ IIT Selections"],
  },
  {
    id: 3,
    name: "Priya Verma",
    role: "Curriculum Developer",
    bio: "Designs innovative and engaging course materials. Focuses on conceptual clarity and practical applications.",
    image: "PV",
    achievements: ["M.Ed", "Curriculum Specialist", "Interactive Learning Modules"],
  },
];

// Core values
export const CORE_VALUES = [
  {
    icon: "🎯",
    title: "Excellence",
    description: "We strive for the highest standards in mathematics education",
  },
  {
    icon: "❤️",
    title: "Student-Centric",
    description: "Every student's success is our priority",
  },
  {
    icon: "💡",
    title: "Innovation",
    description: "We constantly evolve our teaching methods",
  },
  {
    icon: "🤝",
    title: "Support",
    description: "Personalized guidance for every learner",
  },
];

// Contact methods
export const CONTACT_METHODS = [
  {
    icon: "📧",
    title: "Email",
    details: "info@mathignita.com",
    description: "Send us an email anytime",
  },
  {
    icon: "📞",
    title: "Phone",
    details: "+1 (555) 123-4567",
    description: "Call us during business hours",
  },
  {
    icon: "📍",
    title: "Address",
    details: "123 Education Street, Math City",
    description: "Visit our office",
  },
  {
    icon: "💬",
    title: "WhatsApp",
    details: "+1 (555) 987-6543",
    description: "Quick support via WhatsApp",
  },
];

// FAQs
export const FAQS = [
  {
    question: "What are your class timings?",
    answer:
      "We offer flexible class schedules with options for morning, evening, and weekend batches. You can choose what suits you best.",
  },
  {
    question: "Do you provide online classes?",
    answer:
      "Yes, we offer both online and offline classes. Our online platform is interactive with live sessions and recorded classes for later viewing.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "We offer a 14-day money-back guarantee if you're not satisfied. You can also pause or cancel your subscription anytime.",
  },
  {
    question: "How often are classes held?",
    answer:
      "Class frequency depends on your chosen program. Foundation: 4/week, Intermediate: 6/week, Advanced: 8/week.",
  },
];

// Testimonials
export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Grade 10 Student",
    content: "Math Ignita completely changed how I understand mathematics. From struggling to scoring 95%!",
    rating: 5,
    avatar: "SJ",
  },
  {
    id: 2,
    name: "Ravi Kumar",
    role: "Parent",
    content: "My son's confidence in math improved drastically. The teachers are incredibly supportive.",
    rating: 5,
    avatar: "RK",
  },
  {
    id: 3,
    name: "Emma Wilson",
    role: "Grade 12 Student",
    content: "The personalized approach and doubt-solving sessions are exceptional. Highly recommended!",
    rating: 5,
    avatar: "EW",
  },
];

// Success stories
export const SUCCESS_STORIES = [
  {
    id: 1,
    name: "Aarjav Patel",
    board: "CBSE XII",
    score: "98/100",
    improvement: "From 62 to 98",
    story:
      "Started with weak fundamentals but consistent practice and Muskan ma'am's guidance completely transformed my approach to math.",
  },
  {
    id: 2,
    name: "Neha Sharma",
    board: "ICSE X",
    score: "95/100",
    improvement: "From 58 to 95",
    story:
      "The personalized attention and problem-solving strategies helped me overcome my math anxiety completely.",
  },
  {
    id: 3,
    name: "Rohan Desai",
    board: "IIT JEE",
    score: "285/300",
    improvement: "Qualified IIT",
    story:
      "Advanced problem-solving techniques and mock tests prepared me perfectly for the competitive exam.",
  },
  {
    id: 4,
    name: "Priya Singh",
    board: "NEET",
    score: "720/720",
    improvement: "Qualified AIIMS",
    story:
      "Focus on concepts and regular assessments made all the difference in my NEET preparation.",
  },
];

// Statistics - Math Ignitia Impact
export const STATISTICS = [
  { number: "500+", label: "Happy Students" },
  { number: "95%", label: "Success Rate" },
  { number: "10+", label: "Countries Served" },
];

// Achievements
export const ACHIEVEMENTS = [
  {
    year: "2024",
    count: 450,
    label: "IIT Selections",
  },
  {
    year: "2024",
    count: 320,
    label: "NEET Qualifications",
  },
  {
    year: "2024",
    count: 890,
    label: "Grade Improvements",
  },
];

// Demo Features
export const DEMO_FEATURES = [
  {
    icon: "📚",
    title: "Interactive Learning",
    description: "See how we teach with live examples and hands-on activities"
  },
  {
    icon: "🎯",
    title: "Personalized Approach",
    description: "Understand how we customize learning for each child"
  },
  {
    icon: "🏆",
    title: "Success Stories",
    description: "Hear from students who transformed their math skills"
  },
  {
    icon: "💬",
    title: "Q&A Session",
    description: "Ask any questions about programs, curriculum, or enrollment"
  }
];
