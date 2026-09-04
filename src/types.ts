export interface ProjectItem {
  id: string;
  title: string;
  category: 'Enterprise & IT' | 'E-Commerce' | 'AI & Innovation' | 'Global Trade';
  description: string;
  url: string;
  technologies: string[];
  role: string;
  highlights: string[];
  badge?: string;
  previewGradient: string;
  image?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  code: string;
  category: string;
  iconName: string;
  description: string;
  skills: string[];
  date?: string;
  validity?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  tagline: string;
  popular?: boolean;
  features: string[];
  deliveryTime: string;
  idealFor: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientRole: string;
  company: string;
  location: string;
  rating: number;
  review: string;
  date: string;
  verifiedProject: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
