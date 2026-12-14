export interface Cert {
  title: string
  issuer: string
  date: string
}

export const certs: Cert[] = [
  { title: 'Introduction to Agent Skills', issuer: 'Anthropic', date: 'Jun 2026' },
  { title: 'Claude Code in Action', issuer: 'Anthropic', date: 'May 2026' },
  { title: 'Claude Code 101', issuer: 'Anthropic', date: 'May 2026' },
  { title: 'Generative AI Mastermind', issuer: 'Outskill', date: 'Mar 2026' },
  { title: 'IBM Blockchain Essentials V2', issuer: 'IBM', date: 'Oct 2019' },
  { title: 'Blockchain Essentials', issuer: 'Cognitive Class', date: 'Oct 2019' },
  { title: 'Blockchain for Business — Hyperledger', issuer: 'Course', date: 'Completed' },
  { title: 'Front-End Web Development Scholarship', issuer: 'Google India Challenge', date: 'Awarded' },
]
