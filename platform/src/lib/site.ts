export const BRAND = {
  name: "Acton360",
  siteTitle: "Acton360.com",
  domain: "acton360.com",
  tagline: "Where we connect Handyman to opportunities.",
  metaDescription:
    "We connect expertise to opportunities. Acton360 is a collaboration hub for anyone seeking services (i.e. Job Providers) and those who provide these services (Service Providers).",
  footerTagline: "...where expertise aligns with opportunity",
  primary: "#1e5656",
  accent: "#cca043",
  youtubeId: "gLpA_I_H_Yw",
  youtubeEmbedUrl: "https://www.youtube.com/embed/gLpA_I_H_Yw",
  youtubeTitle: "Welcome to acton360.com - YouTube",
  logoSrc: "/acton360-logo.png",
  logoCdn:
    "https://b46d1eb0c35a394632b39401a3064c4e.cdn.bubble.io/cdn-cgi/image/w=,h=,f=auto,dpr=2,fit=contain/f1718731073013x178440175852828000/Acton360_Logo-2removebg-preview3.png",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/how-we-operate", label: "How We Operate" },
  { href: "/contact-us", label: "Contact Us" },
  { href: "/sign-in", label: "Sign In" },
] as const;

export const FOOTER_SECTIONS = {
  help: [
    { href: "/contact-us", label: "Contact us" },
    { href: "/help-center", label: "Help center" },
  ],
  company: [
    { href: "/about-us", label: "About Us" },
    { href: "/careers", label: "Careers" },
    { href: "/value-proposition", label: "Value Proposition" },
    { href: "/faq", label: "FAQ's" },
  ],
  legal: [
    { href: "/terms-of-service", label: "Terms of Service" },
    { href: "/privacy-policy", label: "Privacy Policy" },
  ],
} as const;

export const WHY_CHOOSE_US = [
  "Easy access to vetted vendors and service providers.",
  "Less time spent searching for credible service providers.",
  "Post Jobs and select vendors based on value proposition.",
] as const;

export const POPULAR_SERVICES = [
  "Healthcare",
  "Cleaning",
  "Fitness & Wellness",
] as const;

export const SERVICE_PROVIDER_BULLETS = [
  "Meet clients you're excited to work with and take your career or business to new heights.",
  "Maximize your marketing dollars and return on investments.",
  "Enhance your brand through customer ratings.",
  "Explore different ways to earn",
] as const;
