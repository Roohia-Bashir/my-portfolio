'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Coffee, Rocket, Code2, Zap, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '-100px' });

  return (
    <section id="about" className="py-24 sm:py-32 px-6 relative overflow-hidden bg-gradient-to-b from-white via-gray-50/50 to-white">
      {/* Animated background blobs */}
      <motion.div
        className="absolute right-10 top-20 w-96 h-96 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute left-10 bottom-20 w-80 h-80 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, type: 'spring' }}
            className="relative max-w-md mx-auto"
          >
            <div className="relative text-center">
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="mb-6 mx-auto w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
              >
                <Image
                  src="/profiel-image.jpeg"
                  alt="Roohia"
                  width={320}
                  height={320}
                  className="w-full h-full object-cover"
                  priority
                />
              </motion.div>
              <p className="font-display font-black text-3xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                Roohia
              </p>
              <p className="text-base text-gray-600 font-medium">Full-Stack Developer & AI Engineer</p>
            </div>
          </motion.div>

          {/* Right — Enhanced text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ delay: 0.3, type: 'spring' }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
            >
              <Rocket className="w-4 h-4" />
              About Me
            </motion.div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tight mb-6 leading-tight">
              I Build Things
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                People Actually Use.
              </span>
            </h2>

            <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
              <p className="text-base sm:text-lg">
                I&apos;m <span className="text-gray-900 font-bold">Roohia</span>, a Full-Stack Developer who doesn&apos;t just write code—I ship products that solve real problems.
              </p>

              <div className="space-y-3 my-6">
                {[
                  { text: 'AI-powered autonomous systems', sub: 'managing business operations 24/7' },
                  { text: 'Event-driven microservices', sub: 'handling thousands of requests' },
                  { text: 'E-commerce platforms', sub: 'processing real transactions' },
                  { text: 'Cloud-native applications', sub: 'deployed on Kubernetes' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-start gap-3 p-3 rounded-xl bg-gradient-to-r from-gray-50 to-transparent hover:from-primary/5 transition-all"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-gray-900 font-semibold">{item.text}</span>
                      <span className="text-gray-600"> {item.sub}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <p className="text-base">
                I believe software should be <span className="text-gray-900 font-semibold">delightful to use</span>,
                not just functional. Every project gets my full attention—from the first line of code
                to the final deployment.
              </p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8 }}
                className="text-base sm:text-lg font-bold text-gray-900 pt-2"
              >
                No fluff. No prototypes. Just production-grade software that works.
              </motion.p>
            </div>

            {/* Enhanced quality badges */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { icon: Rocket, label: 'Production-Ready', desc: 'Deployed & live', gradient: 'from-blue-500 to-indigo-500', bg: 'from-blue-50 to-indigo-50' },
                { icon: Heart, label: 'Real Impact', desc: 'Solves problems', gradient: 'from-pink-500 to-red-500', bg: 'from-pink-50 to-red-50' },
                { icon: Coffee, label: 'Full-Stack', desc: 'End to end', gradient: 'from-orange-500 to-amber-500', bg: 'from-orange-50 to-amber-50' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1, type: 'spring' }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className={`p-4 sm:p-5 rounded-2xl bg-gradient-to-br ${item.bg} border-2 border-white shadow-lg hover:shadow-xl transition-all group cursor-default`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="font-bold text-sm text-gray-900 mb-1">{item.label}</div>
                  <div className="text-xs text-gray-600">{item.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}