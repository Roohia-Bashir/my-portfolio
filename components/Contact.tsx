'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, MapPin, Send, CheckCircle, Loader2 } from 'lucide-react';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '-100px' });
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    // Add your email service here (EmailJS, Resend, etc.)
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', service: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[2px] w-8 bg-primary" />
            <span className="text-xs font-mono text-primary uppercase tracking-widest">Contact</span>
            <div className="h-[2px] w-8 bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight mb-4">
            Ready to Build
            <br />
            <span className="text-gradient">Something Real?</span>
          </h2>
          <p className="text-sm sm:text-base text-muted max-w-lg mx-auto">
            Tell me what you need. I&apos;ll tell you if I can build it—and how fast we can ship.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-10">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            className="lg:col-span-2 space-y-4 sm:space-y-6"
          >
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100">
              <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">⚡</div>
              <h3 className="font-display font-black text-base sm:text-lg mb-2">Let&apos;s Talk Tech</h3>
              <p className="text-muted text-xs sm:text-sm leading-relaxed">
                No sales pitch. No fluff. Just a straight conversation about what you need and whether I&apos;m the right fit to build it.
              </p>
            </div>

            <div className="space-y-3">
              <a href="mailto:roohia@email.com" className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white rounded-2xl border border-gray-100 hover:border-primary/30 transition-colors group">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-muted uppercase">Email</div>
                  <div className="text-xs sm:text-sm font-semibold">roohia@email.com</div>
                </div>
              </a>

              <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white rounded-2xl border border-gray-100">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-muted uppercase">Location</div>
                  <div className="text-xs sm:text-sm font-semibold">Karachi, Pakistan 🇵🇰</div>
                  <div className="text-[10px] text-muted">PKT (UTC+5) · Mon–Sat</div>
                </div>
              </div>
            </div>

            {/* Response time */}
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-green-50 border border-green-200">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-green-700 font-semibold">Usually replies within 24 hours</span>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-3xl p-5 sm:p-6 md:p-8 border border-gray-100 shadow-sm">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center gap-4"
                >
                  <CheckCircle className="w-12 h-12 text-green-500" />
                  <h3 className="font-display font-black text-xl">Message Received! 🎉</h3>
                  <p className="text-muted text-sm max-w-xs">I&apos;ll review your project and get back to you within 24 hours with an honest assessment.</p>
                  <button onClick={() => setStatus('idle')} className="text-xs text-muted hover:text-primary transition-colors mt-2">
                    Send another →
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono text-muted uppercase tracking-widest block mb-1.5">Your Name</label>
                      <input
                        type="text" name="name" value={form.name} onChange={handleChange}
                        placeholder="Sarah Johnson" required
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-muted uppercase tracking-widest block mb-1.5">Your Email</label>
                      <input
                        type="email" name="email" value={form.email} onChange={handleChange}
                        placeholder="sarah@company.com" required
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-muted uppercase tracking-widest block mb-1.5">What do you need?</label>
                    <select
                      name="service" value={form.service} onChange={handleChange} required
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm focus:outline-none focus:border-primary transition-colors text-muted"
                    >
                      <option value="" disabled>What do you need built?</option>
                      <option value="fullstack">Full-Stack Web App (MVP to Production)</option>
                      <option value="ai">AI-Powered System (Agents, RAG, Automation)</option>
                      <option value="cloud">Cloud-Native Architecture (Kubernetes, Microservices)</option>
                      <option value="other">Not sure yet—let&apos;s figure it out</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-muted uppercase tracking-widest block mb-1.5">What&apos;s the problem?</label>
                    <textarea
                      name="message" value={form.message} onChange={handleChange}
                      placeholder="What are you trying to build? What problem does it solve? Any timeline or budget constraints?"
                      rows={4} required
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(124,58,237,0.3)' }}
                    whileTap={{ scale: 0.98 }}
                    type="submit" disabled={status === 'loading'}
                    className="w-full py-4 bg-primary text-white font-bold rounded-xl flex items-center justify-center gap-3 transition-all disabled:opacity-60"
                  >
                    {status === 'loading' ? (
                      <><Loader2 className="w-4 h-4 animate-spin" />Sending...</>
                    ) : (
                      <>Send Message <Send className="w-4 h-4" /></>
                    )}
                  </motion.button>

                  <p className="text-center text-[10px] text-muted">
                    ✓ Free consultation · ✓ No commitment · ✓ Honest assessment of fit
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}