import type { Project, CaseStudy, Service, Award, ClientLogo, Testimonial } from "@shared/schema";

export const services: Service[] = [
  {
    id: "1",
    title: "Commercial Films",
    description: "High-impact advertising campaigns that capture attention and drive results. From concept to final delivery, we create visuals that resonate with your audience.",
    icon: "Film",
  },
  {
    id: "2",
    title: "Brand Documentaries",
    description: "Authentic storytelling that reveals the heart of your brand. We craft compelling narratives that build emotional connections with your audience.",
    icon: "Clapperboard",
  },
  {
    id: "3",
    title: "Product Launches",
    description: "Cinematic product reveals that generate buzz and anticipation. We transform product features into visual experiences that captivate and convert.",
    icon: "Rocket",
  },
  {
    id: "4",
    title: "Corporate Vision",
    description: "Executive communications and company narratives that inspire stakeholders. Professional productions that elevate your corporate message.",
    icon: "Building2",
  },
  {
    id: "5",
    title: "Event Coverage",
    description: "Multi-camera productions that capture the energy and emotion of your events. From conferences to galas, we document moments that matter.",
    icon: "Camera",
  },
  {
    id: "6",
    title: "Post-Production",
    description: "World-class editing, color grading, and visual effects that elevate your footage. Our post team transforms raw content into polished masterpieces.",
    icon: "Palette",
  },
];

export const projects: Project[] = [
  {
    id: "1",
    title: "Velocity",
    category: "Automotive",
    thumbnail: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80",
    year: "2024",
    client: "Luxe Motors",
    description: "A cinematic journey through speed, precision, and automotive excellence.",
  },
  {
    id: "2",
    title: "Origins",
    category: "Documentary",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
    year: "2024",
    client: "Heritage Foundation",
    description: "Exploring the roots of innovation through personal narratives.",
  },
  {
    id: "3",
    title: "Horizon",
    category: "Brand Film",
    thumbnail: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    year: "2024",
    client: "Atlas Ventures",
    description: "A vision of tomorrow, crafted for those who shape it.",
  },
  {
    id: "4",
    title: "Essence",
    category: "Fashion",
    thumbnail: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    year: "2023",
    client: "Maison Élégance",
    description: "Capturing the artistry and craftsmanship of haute couture.",
  },
  {
    id: "5",
    title: "Momentum",
    category: "Tech",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    year: "2023",
    client: "NexGen Systems",
    description: "The future of computing, visualized.",
  },
  {
    id: "6",
    title: "Sanctuary",
    category: "Hospitality",
    thumbnail: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    year: "2023",
    client: "Serenity Resorts",
    description: "An immersive escape into luxury and tranquility.",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "1",
    title: "Velocity Campaign",
    client: "Luxe Motors",
    category: "Automotive Commercial",
    heroImage: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80",
    concept: "Create an emotionally charged campaign that positions the new flagship sedan as the pinnacle of automotive engineering and luxury. The narrative follows the journey of transformation—from raw materials to refined excellence.",
    storyboard: "The film opens with abstract shots of metal being forged, transitioning through precision engineering sequences, and culminating in the vehicle emerging from shadow into light. Each frame was meticulously planned to build anticipation.",
    execution: "Shot over 12 days across 3 countries using RED V-Raptor cameras with anamorphic lenses. The production utilized a combination of practical driving sequences, controlled studio environments, and CGI enhancement for seamless visual continuity.",
    behindTheScenes: [
      "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600&q=80",
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&q=80",
    ],
    outcomes: [
      "47M+ global impressions in first month",
      "312% increase in test drive bookings",
      "Gold Lion at Cannes Lions 2024",
      "Featured in AdAge Top 10 Automotive Campaigns",
    ],
    testimonial: {
      quote: "APERTURE delivered beyond our highest expectations. The campaign didn't just showcase our vehicle—it told our brand's story in a way that resonated deeply with our audience.",
      author: "Marcus Chen",
      role: "Global CMO, Luxe Motors",
    },
  },
  {
    id: "2",
    title: "Origins Documentary",
    client: "Heritage Foundation",
    category: "Documentary Series",
    heroImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80",
    concept: "A three-part documentary exploring how innovation emerges from unexpected places. We followed entrepreneurs, scientists, and artists to uncover the common threads that bind creative breakthroughs.",
    storyboard: "Each episode was structured around a central question, with parallel narratives that converged in the final act. Visual motifs of light, space, and connection carried through all three parts.",
    execution: "Filmed across 8 months in 12 locations worldwide. Our approach prioritized intimate, observational cinematography that let subjects tell their stories authentically. The post-production process involved extensive archival integration.",
    behindTheScenes: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80",
    ],
    outcomes: [
      "Emmy nomination for Outstanding Documentary",
      "2.3M streaming views in first quarter",
      "Educational licensing to 400+ institutions",
      "Subject of Harvard Business Review case study",
    ],
    testimonial: {
      quote: "The APERTURE team approached our project with the sensitivity and depth it deserved. They didn't just document—they illuminated.",
      author: "Dr. Sarah Mitchell",
      role: "Director, Heritage Foundation",
    },
  },
];

export const awards: Award[] = [
  { id: "1", name: "Cannes Lions", year: "2024", category: "Gold - Film Craft" },
  { id: "2", name: "Clio Awards", year: "2024", category: "Grand Prix" },
  { id: "3", name: "D&AD", year: "2023", category: "Yellow Pencil" },
  { id: "4", name: "One Show", year: "2023", category: "Best of Show" },
  { id: "5", name: "AICP", year: "2024", category: "Best Direction" },
  { id: "6", name: "LIA", year: "2023", category: "Gold - Production" },
  { id: "7", name: "Emmy Awards", year: "2024", category: "Nominated" },
  { id: "8", name: "Webby Awards", year: "2024", category: "Best Video" },
];

export const clientLogos: ClientLogo[] = [
  { id: "1", name: "Apple", logo: "Apple" },
  { id: "2", name: "Google", logo: "Google" },
  { id: "3", name: "Nike", logo: "Nike" },
  { id: "4", name: "Mercedes-Benz", logo: "Mercedes" },
  { id: "5", name: "Sony", logo: "Sony" },
  { id: "6", name: "Netflix", logo: "Netflix" },
  { id: "7", name: "Spotify", logo: "Spotify" },
  { id: "8", name: "Airbnb", logo: "Airbnb" },
  { id: "9", name: "Adobe", logo: "Adobe" },
  { id: "10", name: "Samsung", logo: "Samsung" },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote: "Working with APERTURE transformed how we think about visual storytelling. Their cinematic approach elevated our brand to new heights.",
    author: "Jennifer Walsh",
    role: "VP of Marketing",
    company: "TechVentures Inc.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    id: "2",
    quote: "The attention to detail and creative vision they brought to our campaign was exceptional. Every frame was crafted with purpose.",
    author: "Michael Torres",
    role: "Creative Director",
    company: "Luxe Brands Global",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
  {
    id: "3",
    quote: "APERTURE doesn't just produce videos—they create experiences. Our documentary series exceeded every expectation.",
    author: "Dr. Elena Rodriguez",
    role: "Executive Producer",
    company: "Insight Media",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
];

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export const projectTypes = [
  "Commercial Film",
  "Brand Documentary",
  "Product Launch",
  "Corporate Video",
  "Event Coverage",
  "Other",
];

export const budgetRanges = [
  "Under $50,000",
  "$50,000 - $150,000",
  "$150,000 - $500,000",
  "$500,000+",
  "To be discussed",
];

export const timelines = [
  "Immediate (1-2 weeks)",
  "Short-term (1-2 months)",
  "Standard (2-4 months)",
  "Long-term (4+ months)",
  "Flexible",
];
