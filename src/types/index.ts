export interface Project {
  id: string
  name: string
  description: string
  image: string
  tags: string[]
  demoUrl?: string
  downloadUrl?: string
  sourceUrl?: string
}

export interface BlogMeta {
  slug: string
  title: string
  date: string
  category: string
  excerpt: string
}

export interface Profile {
  name: string
  tagline: string
  bio: string
  avatar: string
  skills: string[]
  email: string
  github: string
  location: string
}

export interface ResumeSection {
  title: string
  items: ResumeItem[]
}

export interface ResumeItem {
  id: string
  title: string
  subtitle: string
  date: string
  description: string
}

export interface NavItem {
  label: string
  path: string
}
