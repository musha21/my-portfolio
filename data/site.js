import { projects } from './projects';

export const site = {
  name: 'Mohamed Musharaf',
  title: 'Full-Stack Software Engineer | AI-Integrated Product Developer | Creative Problem Solver',
  mobileTitle: 'Full-Stack · AI Product Developer',
  pitch: 'Building Digital Products That Solve Real-World Problems.',
  shortBio:
    "I'm a Full-Stack Software Engineer passionate about building end-to-end SaaS products, modern web applications, and AI-integrated solutions. I combine technical problem-solving, creative thinking, and product development skills to transform ideas into practical digital experiences.",
  about: [
    "I'm a software engineer with experience in full-stack software development and graphic design — a combination that lets me build systems that work well and look right.",
    'I build responsive web applications, backend systems, REST APIs, and database-driven solutions, and I have worked across the complete SaaS product development lifecycle, from idea to production.',
    "I have a strong interest in AI integration and scalable software architecture, and I'm skilled at learning new technologies quickly when a product needs them.",
    "I'm driven to build innovative digital products for businesses and users worldwide.",
  ],
  approach: {
    headline: 'Problem First. Technology Second.',
    body: 'Great software starts with understanding the real problem. I work through every product end to end:',
    steps: [
      'Understand real-world business problems',
      'Identify user requirements',
      'Design practical software solutions',
      'Develop frontend and backend systems',
      'Integrate APIs and databases',
      'Test applications and improve functionality',
      'Continuously improve products through feedback',
    ],
    values:
      'I value clean code, fast learning, creative thinking, end-to-end product development, continuous improvement, and delivering genuine value.',
  },
  contact: {
    headline: "Have an Idea? Let's Build It.",
    body: "I'm interested in full-stack engineering, SaaS product development, AI-powered applications, and innovative technology solutions.",
    invite:
      "I'm open to connecting with software engineering teams, collaborating on innovative projects, and exploring opportunities to build impactful digital products.",
    cta: "Let's build something meaningful together.",
    email: 'mohamedmusharaf2021@gmail.com',
    portfolioUrl: '',
    github: 'https://github.com/musha21',
    linkedin: 'https://linkedin.com/in/musha2021',
  },
  cv: {
    href: '/Mohamed-Musharaf-CV.pdf',
    filename: 'Mohamed-Musharaf-CV.pdf',
  },
  heroImages: {
    base: '/images/hero-base.webp',
    alternate: '/images/hero-alt.webp',
  },
  heroStats: [
    { number: String(projects.length), suffix: '', label: 'PROJECTS BUILT' },
    { number: '5', suffix: '+', label: 'TECHNOLOGY AREAS' },
    { number: '2', suffix: '+', label: 'YEARS BUILDING' },
  ],
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],
  copyright: '© 2026 Mohamed Musharaf. All rights reserved.',
};
