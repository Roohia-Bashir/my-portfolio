'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const SKILLS = {
  '🌐 Frontend': ['Next.js', 'React 19', 'TypeScript', 'TailwindCSS', 'Radix UI', 'Docusaurus'],
  '⚙️ Backend': ['FastAPI', 'Python 3.13+', 'Node.js', 'SQLModel', 'REST APIs'],
  '🗄️ Databases': ['PostgreSQL (Neon)', 'Redis', 'Kafka (Redpanda)', 'Vector DBs'],
  '🤖 AI & Automation': ['OpenAI API', 'Claude API', 'MCP Protocol', 'RAG Systems', 'Autonomous Agents'],
  '☁️ Cloud & DevOps': ['Docker', 'Kubernetes', 'Vercel', 'GitHub Actions', 'Dapr'],
  '🔧 Tools & Integrations': ['Sanity CMS', 'Clerk Auth', 'Socket.IO', 'Playwright', 'Odoo ERP'],
};

const TICKER = ['Next.js', 'React', 'TypeScript', 'FastAPI', 'Python', 'PostgreSQL', 'Docker', 'Kubernetes', 'OpenAI', 'Claude API', 'Kafka', 'TailwindCSS', 'Vercel', 'MCP Protocol', 'Sanity CMS', 'Redis'];

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '-100px' });

  return (
    <section id="skills" className="py-24 sm:py-32 px-6 bg-gray-50/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[2px] w-8 bg-primary" />
            <span className="text-xs font-mono text-primary uppercase tracking-widest">Skills</span>
            <div className="h-[2px] w-8 bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight mb-4">
            Tech Stack I <span className="text-gradient">Actually Use.</span>
          </h2>
          <p className="text-muted max-w-lg mx-auto">
            Every technology here has been battle-tested in production. No buzzwords, just proven tools.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
          {Object.entries(SKILLS).map(([category, skills], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 hover:border-primary/30 transition-colors"
            >
              <h3 className="font-display font-black text-base mb-4">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.08, backgroundColor: '#7c3aed', color: '#fff' }}
                    className="pill bg-gray-50 text-muted border-gray-200 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ticker */}
        <div className="relative overflow-hidden border-y border-gray-100 py-6">
          <div className="flex gap-8 animate-marquee whitespace-nowrap">
            {[...TICKER, ...TICKER, ...TICKER].map((tech, i) => (
              <span key={i} className="flex items-center gap-3 text-muted font-mono text-sm">
                <span className="text-primary/40">◆</span>
                {tech}
              </span>
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-gray-50 to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-gray-50 to-transparent z-10" />
        </div>
      </div>
    </section>
  );
}