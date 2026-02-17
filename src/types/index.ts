export interface NavItem {
  label: string
  href: string
}

export interface SkillCategory {
  category: string
  icon: string
  skills: string[]
}

export interface Experience {
  title: string
  company: string
  period: string
  location: string
  highlights: string[]
}

export interface Project {
  name: string
  role: string
  techStack: string[]
  description: string
  featured: boolean
}

export interface Education {
  degree: string
  institution: string
  period: string
  focus: string
  coursework?: string[]
}

export interface Certification {
  provider: string
  name: string
}

export interface SocialLink {
  label: string
  url: string
  icon: 'email' | 'phone' | 'linkedin' | 'github' | 'location'
}

export interface ResumeData {
  name: string
  title: string
  subtitles: string[]
  location: string
  email: string
  phone: string
  summary: string
  skills: SkillCategory[]
  experience: Experience[]
  projects: Project[]
  education: Education[]
  certifications: Certification[]
  socialLinks: SocialLink[]
}
