'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    emoji: '💬',
    title: 'Discovery Call',
    desc: 'We start with a quick conversation—what you need, what problem you\'re solving, and what success looks like. No jargon, just clarity.',
    color: 'from-blue-50 to-indigo-50',
    accentColor: 'from-blue-500 to-indigo-500',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    number: '02',
    emoji: '📋',
    title: 'Spec & Plan',
    desc: 'Before any code is written, I document exactly what will be built. You review and approve it. No surprises, no scope creep.',
    color: 'from-purple-50 to-pink-50',
    accentColor: 'from-purple-500 to-pink-500',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    number: '03',
    emoji: '⚡',
    title: 'Build & Update',
    desc: 'I build fast with regular updates. You always know where things stand—no disappearing for weeks and delivering something unexpected.',
    color: 'from-orange-50 to-red-50',
    accentColor: 'from-orange-500 to-red-500',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
  },
  {
    number: '04',
    emoji: '🚀',
    title: 'Ship & Handoff',
    desc: 'Deployed, documented, and handed over cleanly. You get everything—codebase, docs, and a walkthrough. Project ends when you\'re confident.',
    color: 'from-green-50 to-emerald-50',
    accentColor: 'from-green-500 to-emerald-500',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
  },
];

export default function HowIWork() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '-100px' });

  return (
    <section id="process" className="py-24 sm:py-32 px-6 relative overflow-hidden bg-gradient-to-b from-white via-gray-50/50 to-white">
      {/* Animated background blobs */}
      <motion.div
        className="absolute left-10 top-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-10 bottom-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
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
            <CheckCircle2 className="w-4 h-4" />
            Simple & Predictable Process
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tight mb-6">
            How I <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">Work.</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Four simple steps. Same process every time—because predictability is what lets you trust the outcome.
          </p>
        </motion.div>

        {/* Timeline layout for desktop, stacked for mobile */}
        <div className="relative">
          {/* Connecting line - hidden on mobile */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-accent/20 to-secondary/20 -translate-x-1/2" />

          <div className="space-y-12 lg:space-y-24">
            {STEPS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.2, duration: 0.6, type: 'spring' }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                  i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Card */}
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="w-full lg:w-5/12 relative"
                >
                  <div className={`relative bg-gradient-to-br ${step.color} rounded-3xl p-6 sm:p-8 border-2 border-white shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group`}>
                    {/* Gradient overlay on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.accentColor} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                    {/* Corner accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/50 rounded-bl-[4rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                      {/* Number badge */}
                      <div className="flex items-center justify-between mb-6">
                        <motion.div
                          className={`w-16 h-16 rounded-2xl ${step.iconBg} flex items-center justify-center text-3xl shadow-lg`}
                          whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                        >
                          {step.emoji}
                        </motion.div>
                        <span className={`text-6xl font-display font-black ${step.iconColor} opacity-20`}>
                          {step.number}
                        </span>
                      </div>

                      {/* Content */}
                      <h3 className="text-xl sm:text-2xl font-display font-black mb-3 text-gray-900">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    {/* Shine effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                      initial={false}
                    />
                  </div>
                </motion.div>

                {/* Center dot - only on desktop */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: i * 0.2 + 0.3, type: 'spring' }}
                  className="hidden lg:flex w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent shadow-lg items-center justify-center relative z-20"
                >
                  <span className="text-white font-bold text-lg">{step.number}</span>
                  <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>

                {/* Spacer for alignment */}
                <div className="hidden lg:block w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-20"
        >
          <div className="inline-flex flex-col items-center gap-4 p-8 rounded-3xl bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/10">
            <p className="text-gray-700 font-medium text-base sm:text-lg">
              Every project. Every time. No exceptions.
            </p>
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl hover:shadow-xl transition-all group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Start Your Project
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}