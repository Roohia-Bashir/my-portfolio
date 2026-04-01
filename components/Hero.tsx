'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Code2, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen relative flex items-center overflow-hidden dot-grid">

      {/* Blobs */}
      <div className="absolute top-20 -left-20 w-72 h-72 bg-primary/20 rounded-full animate-blob blur-3xl" />
      <div className="absolute top-40 right-10 w-64 h-64 bg-accent/20 rounded-full animate-blob animation-delay-2000 blur-3xl" />
      <div className="absolute bottom-20 left-1/3 w-56 h-56 bg-secondary/20 rounded-full animate-blob animation-delay-4000 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for freelance work
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black tracking-tight leading-[1.05] mb-6"
            >
              Your Tech Project
              <span className="text-gradient block">Is Stuck.</span>
              I&apos;ll Unstick It<span className="text-primary">.</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-base sm:text-lg text-muted leading-relaxed mb-8 sm:mb-10 max-w-lg"
            >
              Full-Stack Developer & AI Engineer who ships <span className="text-text font-semibold">production-ready code</span>—not prototypes.
              From MVP to microservices, I build what actually works.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.04, boxShadow: '0 10px 40px rgba(124,58,237,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-primary text-white font-bold rounded-2xl group text-sm sm:text-base"
              >
                Let&apos;s Talk About Your Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border-2 border-gray-200 text-text font-bold rounded-2xl hover:border-primary hover:text-primary transition-colors text-sm sm:text-base"
              >
                See My Work
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-6 sm:gap-8 mt-8 sm:mt-12 pt-8 sm:pt-12 border-t border-gray-100"
            >
              {[
                { value: '5+', label: 'Production Apps' },
                { value: '15K+',  label: 'Lines of Code' },
                { value: '100%', label: 'Deployed Live' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-display font-black text-primary">{s.value}</div>
                  <div className="text-xs text-muted mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — visual card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative hidden lg:block"
          >
            {/* Main card */}
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />

              {/* Code snippet visual */}
              <div className="bg-gray-950 rounded-2xl p-6 font-mono text-sm mb-6">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <p className="text-gray-500">// roohia.build()</p>
                <p className="text-purple-400 mt-1">const <span className="text-blue-400">stack</span> = {'{'}</p>
                <p className="text-gray-300 ml-4">frontend: <span className="text-green-400">&apos;Next.js&apos;</span>,</p>
                <p className="text-gray-300 ml-4">backend: <span className="text-green-400">&apos;FastAPI&apos;</span>,</p>
                <p className="text-gray-300 ml-4">ai: <span className="text-green-400">&apos;OpenAI&apos;</span>,</p>
                <p className="text-purple-400">{'}'}</p>
              </div>

              {/* Floating badges */}
              <div className="flex flex-wrap gap-2">
                {['Next.js', 'FastAPI', 'AI', 'TypeScript', 'Python'].map((t) => (
                  <span key={t} className="pill bg-primary/5 text-primary border-primary/20">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                <Zap className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-xs font-bold">Fast Delivery</div>
                <div className="text-[10px] text-muted">2–4 weeks</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <div className="text-xs font-bold">AI-Powered</div>
                <div className="text-[10px] text-muted">Smart solutions</div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}