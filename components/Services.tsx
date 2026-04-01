'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Globe, Bot, Layers, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

const SERVICES = [
  {
    icon: Globe,
    emoji: '🌐',
    title: 'Full-Stack Web Apps',
    tagline: 'From idea to deployed product.',
    description: 'Complete web applications that handle real users and real transactions. E-commerce platforms, SaaS tools, internal dashboards. I build the entire stack—frontend, backend, database, deployment.',
    deliverables: [
      'Next.js frontend + FastAPI/Node.js backend',
      'PostgreSQL database with proper schema design',
      'Authentication, payments, third-party APIs',
      'Deployed live on Vercel/AWS with monitoring',
    ],
    gradient: 'from-blue-500 via-indigo-500 to-purple-500',
    bgGradient: 'from-blue-50 via-indigo-50 to-purple-50',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    badge: 'Most Popular',
    badgeGradient: 'from-blue-500 to-indigo-500',
  },
  {
    icon: Bot,
    emoji: '🤖',
    title: 'AI-Powered Systems',
    tagline: 'Autonomous agents that work 24/7.',
    description: 'AI systems that actually do things—not just chatbots. Autonomous agents managing operations, RAG systems answering from your docs, intelligent workflows that save hours of manual work.',
    deliverables: [
      'OpenAI/Claude integration with custom tools',
      'RAG pipelines with vector databases',
      'Autonomous agents with human-in-the-loop',
      'Real-time processing and notifications',
    ],
    gradient: 'from-purple-500 via-pink-500 to-red-500',
    bgGradient: 'from-purple-50 via-pink-50 to-red-50',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    badge: 'Hot 🔥',
    badgeGradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Layers,
    emoji: '☁️',
    title: 'Cloud-Native Architecture',
    tagline: 'Built to scale from day one.',
    description: 'Microservices, event-driven systems, and Kubernetes deployments. When your app needs to handle growth, I build the architecture that won\'t break under pressure.',
    deliverables: [
      'Microservices with Docker & Kubernetes',
      'Event-driven architecture with Kafka',
      'CI/CD pipelines and automated deployment',
      'Monitoring, logging, and error tracking',
    ],
    gradient: 'from-green-500 via-emerald-500 to-teal-500',
    bgGradient: 'from-green-50 via-emerald-50 to-teal-50',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    badge: 'Enterprise',
    badgeGradient: 'from-green-500 to-emerald-500',
  },
];

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '-100px' });

  return (
    <section id="services" className="py-24 sm:py-32 px-6 relative overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" />
            What I Build
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tight mb-6">
            What I <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">Actually Build.</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Not consulting. Not advice. Just working software that solves your problem.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, type: 'spring' }}
              whileHover={{ y: -12 }}
              className="relative group"
            >
              {/* Card */}
              <div className={`relative h-full bg-gradient-to-br ${service.bgGradient} rounded-3xl p-6 sm:p-8 border-2 border-white shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden`}>
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                {/* Top decorative element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/50 rounded-bl-[4rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  {/* Badge */}
                  {service.badge && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={inView ? { scale: 1 } : {}}
                      transition={{ delay: i * 0.15 + 0.3, type: 'spring' }}
                      className="absolute -top-4 -right-4"
                    >
                      <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${service.badgeGradient} text-white text-xs font-bold shadow-lg`}>
                        {service.badge}
                      </div>
                    </motion.div>
                  )}

                  {/* Icon */}
                  <motion.div
                    className={`w-20 h-20 rounded-2xl ${service.iconBg} flex items-center justify-center mb-6 shadow-lg`}
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <service.icon className={`w-10 h-10 ${service.iconColor}`} />
                  </motion.div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-display font-black mb-2 text-gray-900">
                    {service.title}
                  </h3>
                  <p className={`text-sm font-semibold mb-4 bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
                    {service.tagline}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Deliverables */}
                  <div className="space-y-3 mb-6">
                    <p className="text-xs font-mono text-gray-500 uppercase tracking-wider">What You Get:</p>
                    {service.deliverables.map((item, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: i * 0.15 + j * 0.1 + 0.4 }}
                        className="flex items-start gap-2"
                      >
                        <CheckCircle2 className={`w-4 h-4 ${service.iconColor} flex-shrink-0 mt-0.5`} />
                        <span className="text-sm text-gray-700">{item}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.a
                    href="#contact"
                    className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r ${service.gradient} text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all group/btn`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Start Project
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.a>
                </div>

                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                  initial={false}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 text-sm mb-4">
            Not sure which service fits your project?
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary font-bold hover:underline underline-offset-4"
            whileHover={{ x: 5 }}
          >
            Let's talk and figure it out together
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}