export type IconName = 'arrowUpRight' | 'briefcase' | 'chevronDown' | 'code' | 'external' | 'github' | 'linkedin' | 'mail' | 'menu' | 'moon' | 'sun'

export interface Project {
  title: string
  label: string
  description: string
  technologies: string[]
  features: string[]
  githubUrl: string
  liveUrl: string
  isPlaceholder?: boolean
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface SocialLink {
  label: string
  href: string
  icon: 'github' | 'linkedin' | 'mail'
  isPlaceholder?: boolean
}

export const siteConfig = {
  name: 'Sharon Sunu George',
  email: 'mailto:sharonsunugeorge060904@gmail.com',
  role: 'Information Science & Engineering Student',
  focus: ['Web Development', 'AI/ML', 'Software Engineering'],
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/Sharon-Sunu-George?tab=overview&from=2026-09-01&to=2026-09-21', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sharon-sunu-george-42a86a384/', icon: 'linkedin' },
  { label: 'Email', href: siteConfig.email, icon: 'mail' },
]

export const projects: Project[] = [
  {
    title: 'Smart Tracking',
    label: 'Main team project',
    description: 'A React, TypeScript, and Firebase application for making travel more coordinated, visible, and connected.',
    technologies: ['React', 'TypeScript', 'Firebase'],
    features: ['Live tracking', 'Solo and group travel', 'Itinerary planning', 'Rendezvous coordination', 'Maps and location features'],
    githubUrl: 'https://github.com/Sharon-Sunu-George?tab=overview&from=2026-09-01&to=2026-09-21',
    liveUrl: 'https://smart-tracking-25-06.web.app/',
  },
]

export const skills: SkillGroup[] = [
  { category: 'Languages', items: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript'] },
  { category: 'Frontend', items: ['HTML', 'CSS', 'React'] },
  { category: 'Backend / Cloud', items: ['Firebase'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
]

export const education = {
  institution: 'Acharya Institute of Technology',
  degree: 'B.E. Information Science & Engineering',
  location: 'Bangalore, India',
}
