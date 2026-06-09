
import { 
  Server, 
  Code2, 
  Wrench, 
  Monitor, 
  Mail, 
  Linkedin, 
  Instagram, 
  Github,
  MessageCircle,
  MapPin,
  Phone
} from 'lucide-react';
import { NavLink, SocialLink, SkillCategory, Certificate, Education, Project, ContactItem } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Education', href: '#education' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Email', href: 'mailto:rinoongkowijoyo71@gmail.com', icon: Mail },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/rnowjyo', icon: Linkedin },
  { name: 'Github', href: 'https://github.com/rinoodev', icon: Github },
  { name: 'Instagram', href: 'https://www.instagram.com/rnowjyo_', icon: Instagram },
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: 'Back-End',
    subtitle: '',
    icon: Server,
    skills: [
      { 
        name: 'Laravel', 
        level: 'Advanced', 
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' 
      },
      { 
        name: 'Flask', 
        level: 'Intermediate', 
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg' 
      },
      { 
        name: 'MySQL', 
        level: 'Advanced', 
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' 
      },
      { 
        name: 'PostgreSQL', 
        level: 'Basic', 
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' 
      },
      { 
        name: 'PHP', 
        level: 'Advanced', 
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' 
      },
    ]
  },
  {
    title: 'Front-End',
    subtitle: '',
    icon: Code2,
    skills: [
      { 
        name: 'HTML', 
        level: 'Advanced',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg'
      },
      { 
        name: 'CSS', 
        level: 'Advanced',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg'
      },
      { 
        name: 'Tailwind', 
        level: 'Advanced',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg'
      },
      { 
        name: 'Bootstrap', 
        level: 'Intermediate',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg'
      },
      { 
        name: 'React', 
        level: 'Intermediate',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'
      },
      { 
        name: 'JavaScript', 
        level: 'Intermediate',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'
      },
      { 
        name: 'Java', 
        level: 'Basic',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg'
      },
    ]
  },
  {
    title: 'Tools',
    subtitle: '',
    icon: Wrench,
    skills: [
      { 
        name: 'Github', 
        level: 'Intermediate',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg'
      },
      { 
        name: 'Git', 
        level: 'Intermediate',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg'
      },
      { 
        name: 'Insomnia', 
        level: 'Intermediate',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/insomnia/insomnia-original.svg'
      },
      { 
        name: 'Netlify', 
        level: 'Intermediate',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg'
      },
      { 
        name: 'VScode', 
        level: 'Advanced',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg'
      },
      { 
        name: 'Figma', 
        level: 'Intermediate',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg'
      },
      { 
        name: 'Canva', 
        level: 'Intermediate',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg'
      },
      { 
        name: 'Gitbash', 
        level: 'Intermediate',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg'
      },
      { 
        name: 'Laragon', 
        level: 'Intermediate' 
      },
    ]
  },
  {
    title: 'System Operation',
    subtitle: '',
    icon: Monitor,
    skills: [
      { 
        name: 'Windows 11', 
        level: 'Advanced',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg'
      },
    ]
  }
];

export const CERTIFICATES_DATA: Certificate[] = [
  {
    id: 1,
    title: "Certificate Of Participation for @america level up with A.I ",
    issuer: "Collaboration between Clevio And @america",
    image: "img/sertifikat.jpeg" // Placeholder
  },
  {
    id: 2,
    title: "Certificate Of Participation for LCGN 2023",
    issuer: "Clevio",
    image: "img/sertifikat2.jpeg" // Placeholder
  },
  {
    id: 3,
    title: "Certificate Of Participation for LCGN 2025",
    issuer: "Clevio",
    image: "img/sertifikat3.jpeg" // Placeholder
  },
  {
    id: 4,
    title: "Certificate Of Appreciation for PKL from Industrial",
    issuer: "PT Bizpro Indotama",
    image: "img/sertifikat4.jpeg" // Placeholder
  },
  {
    id: 5,
    title: "Certificate Of Appreciation for PKL from School",
    issuer: "SMKN 1 Gunungputri",
    image: "img/sertifikat5.jpeg" // Placeholder
  },
  {
    id: 6,
    title: "Certificate Of Appreciation for BPH ROHIS Period 2025 - 2026",
    issuer: "ROHIS SMKN 1 Gunungputri",
    image: "img/sertifikat6.jpeg" // Placeholder
  },
];

export const EDUCATION_DATA: Education = {
  school: "SMK Negeri 1 Gunungputri",
  major: "PPLG (Pengembangan Perangkat Lunak dan Gim)",
  year: "2023 - 2026",
  logo: "img/logo.png", 
  mapImage: "img/lokasi.png", 
  mapUrl: "https://maps.app.goo.gl/kFRGwamkdadFpEnz8" 
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce platform featuring a product catalog, shopping cart, user authentication, and payment gateway. Built using the MERN stack and styled with Bootstrap CSS.",
    image: "img/img2.png", // Placeholder for dashboard
    repoUrl: "https://github.com/rinoodev/websiteecommerceofficial"
  },
  {
    id: 2,
    title: "Rohis Platform",
    description: "A web-based Rohis platform built with React and Tailwind CSS, showcasing dummy data to simulate features such as activities, organizational structure, articles, and gallery.",
    image: "img/img1.png", // Placeholder for Mac/code
    repoUrl: "https://github.com/rinoodev/websiterohisriyadushshalihinofficial"
  },
  {
    id: 3,
    title: "Digital Library Platform",
    description: "A full-stack Digital Library platform built with Blade and Tailwind CSS.",
    image: "img/img3.png", // Placeholder for Mac/code
    repoUrl: "https://github.com/rinoodev/ProjectUKK"
  },
];

export const CONTACT_INFO: ContactItem[] = [
  {
    icon: MapPin,
    title: "Location",
    content: "Gunungputri, Jawa Barat, Indonesia",
    href: ""
  },
  {
    icon: Mail,
    title: "Email",
    content: "rinoongkowijoyo71@gmail.com",
    href: "mailto:rinoongkowijoyo71@gmail.com"
  },
  {
    icon: Phone,
    title: "Phone",
    content: "+62 877-8710-1391",
    href: "https://wa.me/6287787101391"
  }
];
