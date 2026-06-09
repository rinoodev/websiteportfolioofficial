import { LucideIcon } from 'lucide-react';

export interface NavLink {
  name: string;
  href: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: LucideIcon;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  skills: { name: string; level: string; logo?: string }[];
}

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  image: string;
  link?: string; // tambahkan ini
}

export interface Education {
  school: string;
  major: string;
  year: string;
  logo: string;
  mapImage: string;
  mapUrl: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  repoUrl: string;
}

export interface ContactItem {
  icon: LucideIcon;
  title: string;
  content: string;
  href: string;
}