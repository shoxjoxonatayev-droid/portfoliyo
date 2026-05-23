export interface Project {
  id: string;
  title: string;
  descriptionUz: string;
  descriptionEn: string;
  category: 'web' | 'bot' | 'uiux' | 'all';
  tech: string[];
  image: string;
  github?: string;
  demo?: string;
  telegram?: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'frontend' | 'backend' | 'tools' | 'languages';
}

export interface Service {
  id: string;
  titleUz: string;
  titleEn: string;
  descriptionUz: string;
  descriptionEn: string;
  icon: string; // lucide icon name
  featuresUz: string[];
  featuresEn: string[];
}

export interface Experience {
  period: string;
  roleUz: string;
  roleEn: string;
  company: string;
  descUz: string;
  descEn: string;
}
