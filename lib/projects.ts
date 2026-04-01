export interface Project {
  emoji: string;
  title: string;
  desc: string;
  tech: string[];
  color: string;
  result: string;
  github: string;
  demo: string;
}

export const PROJECTS: Project[] = [
  {
    emoji: '🛍️',
    title: 'Furniro Marketplace',
    desc: 'A full-stack furniture e-commerce platform with headless CMS, authentication, and modern UI. Built for Builder Hackathon 2025 with complete product management system.',
    tech: ['Next.js', 'TypeScript', 'Sanity CMS', 'Clerk Auth', 'TailwindCSS', 'Radix UI'],
    color: 'from-blue-50 to-indigo-50',
    result: 'Deployed on Vercel',
    github: 'https://github.com/Roohia-Bashir/Furniro-Marketplace-Builder-Hackathon-2025',
    demo: 'https://furniro-marketplace-builder-hackathon-2025-six.vercel.app',
  },
  {
    emoji: '🤖',
    title: 'AI Robotics Textbook',
    desc: 'A comprehensive 13-week curriculum covering ROS 2, Gazebo, NVIDIA Isaac, and Vision-Language-Action systems for robotics education with interactive documentation.',
    tech: ['Docusaurus', 'React', 'TypeScript', 'GitHub Pages', 'MDX'],
    color: 'from-purple-50 to-pink-50',
    result: 'Educational resource',
    github: 'https://github.com/Roohia-Bashir/hackathon_textbook_ai_robotics',
    demo: 'https://roohia-bashir.github.io/hackathon_textbook_ai_robotics/',
  },
  {
    emoji: '🚀',
    title: 'Evolution of Todo',
    desc: 'Complete software evolution journey through 5 phases: CLI → Web App → AI Chatbot → Kubernetes → Event-Driven Microservices with real-time notifications and 15,000+ lines of code.',
    tech: ['Python', 'FastAPI', 'Next.js 16', 'React 19', 'PostgreSQL', 'OpenAI', 'Kafka', 'Kubernetes', 'Docker'],
    color: 'from-green-50 to-emerald-50',
    result: '100% spec-driven development',
    github: 'https://github.com/Roohia-Bashir/Hackathon2',
    demo: 'https://hackathon2-mauve.vercel.app',
  },
  {
    emoji: '🤖',
    title: 'Personal AI Employee',
    desc: '24/7 autonomous AI agent managing personal and business affairs with Gmail triage, WhatsApp monitoring, social media posting, Odoo ERP integration, and human-in-the-loop approval system.',
    tech: ['Python 3.13+', 'Claude Code', 'Obsidian', 'MCP Protocol', 'Playwright', 'Odoo ERP'],
    color: 'from-orange-50 to-red-50',
    result: '85-90% cost reduction vs human FTE',
    github: 'https://github.com/Roohia-Bashir/Personal-AI-Employee',
    demo: '#',
  },
  {
    emoji: '📚',
    title: 'Personal Library Manager',
    desc: 'An interactive library management system with Streamlit UI for tracking personal book collections, read status, genre analytics, and complete CRUD operations.',
    tech: ['Python 3.11+', 'Streamlit', 'Pandas', 'JSON'],
    color: 'from-cyan-50 to-blue-50',
    result: 'Functional library system',
    github: 'https://github.com/Roohia-Bashir/Personal-Library-Manager',
    demo: '#',
  },
];
