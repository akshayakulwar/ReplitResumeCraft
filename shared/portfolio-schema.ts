export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  role: string;
  duration: string;
  tags: string[];
  kpis: {
    label: string;
    value: string;
    trend: 'up' | 'down' | 'neutral';
  }[];
  situation: string;
  task: string;
  action: string;
  result: string;
  nextSteps: string;
  image?: string;
  stakeholders?: string[];
  timeline?: {
    phase: string;
    duration: string;
    activities: string[];
  }[];
}

export interface Framework {
  id: string;
  name: string;
  description: string;
  category: string;
  useCase: string;
  example?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  slug: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}