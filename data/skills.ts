export interface SkillGroup {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    items: ['Angular', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'Ionic', 'HTML / CSS', 'GSAP', 'Three.js', 'Lenis'],
  },
  {
    title: 'Backend & APIs',
    items: ['Node.js / Express', 'Java 17 / Spring Boot', 'FastAPI', 'REST APIs'],
  },
  {
    title: 'Data & Messaging',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ', 'Flyway', 'Firebase', 'Supabase'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['Docker / Podman', 'GitLab CI', 'Git', 'AWS S3', 'Vercel', 'Linux'],
  },
  {
    title: 'Testing',
    items: ['Jest', 'Mocha / Chai', 'TDD'],
  },
  {
    title: 'AI & Automation',
    items: ['Claude API', 'Claude Code', 'MCP', 'Gemini AI', 'LLM tooling'],
  },
  {
    title: 'Domain',
    items: ['Clinical / HIPAA', 'Multichain', 'Hyperledger', 'Smart Contracts', 'Localization (Applanga)', 'Swift / SwiftUI'],
  },
]
