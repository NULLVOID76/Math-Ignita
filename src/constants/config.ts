// Route configuration
export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  RESULTS: "/results",
  CONTACT: "/contact",
  PROGRAMS: "/",
} as const;

// API endpoints (if needed for future backend integration)
export const API_ENDPOINTS = {
  GET_PROGRAMS: "/api/programs",
  GET_TESTIMONIALS: "/api/testimonials",
  SUBMIT_CONTACT: "/api/contact",
  BOOK_DEMO: "/api/demo",
} as const;

// Colors - Soft Pastels for Premium Child-Friendly Design
export const COLORS = {
  primary: "#6366f1", // Soft indigo
  secondary: "#a78bfa", // Soft purple/lavender
  accent: "#fb923c", // Soft orange
  softPink: "#fbbf24", // Soft pink
  softBlue: "#93c5fd", // Soft sky blue
  softMint: "#6ee7b7", // Soft mint
  softLavender: "#d8b4fe", // Soft lavender
  success: "#86efac",
  danger: "#fca5a5",
  warning: "#fcd34d",
  white: "#ffffff",
  light: "#f9fafb",
  gray: "#6b7280",
  dark: "#1f2937",
} as const;

// Responsive breakpoints
export const BREAKPOINTS = {
  xs: "640px",
  sm: "768px",
  md: "1024px",
  lg: "1280px",
  xl: "1536px",
} as const;
