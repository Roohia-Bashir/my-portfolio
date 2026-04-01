'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin, Clock, Sparkles } from 'lucide-react';
import { IconBrandGithub, IconBrandLinkedin, IconBrandTwitter } from '@tabler/icons-react';

const NAV = [
  { name: 'About',    href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Work',     href: '#projects' },
  { name: 'Skills',   href: '#skills' },
  { name: 'Contact',  href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-80 h-80 bg-accent/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      {/* Enhanced CTA Section */}
      <div className="relative border-b border-white/10 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-white/60 text-xs font-mono uppercase tracking-widest">
                Still here? Let&apos;s make it happen
              </span>
            </motion.div>

            <h3 className="text-4xl sm:text-6xl md:text-7xl font-display font-black tracking-tight mb-8 leading-tight">
              Let&apos;s Build
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Something Great.
              </span>
            </h3>

            <motion.a
              href="mailto:roohia@email.com"
              className="inline-flex items-center gap-3 px-8 sm:px-10 py-5 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-2xl text-base hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 group relative overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Mail className="w-5 h-5 relative z-10" />
              <span className="truncate relative z-10">roohia@email.com</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="relative z-10"
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </motion.a>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-6 text-white/40 text-xs sm:text-sm">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Reply within 24h
              </span>
              <span className="hidden sm:inline">·</span>
              <span>NDA available</span>
              <span className="hidden sm:inline">·</span>
              <span>No commitment</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-2"
            >
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-black text-xl shadow-lg"
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  R
                </motion.div>
                <span className="font-display font-black text-2xl">
                  Roohia<span className="text-primary">.</span>
                </span>
              </div>
              <p className="text-white/60 text-base mb-6 max-w-md leading-relaxed">
                Full-Stack Developer & AI Engineer crafting beautiful, scalable web solutions that drive real business results.
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                {[
                  { icon: IconBrandGithub, href: '#', label: 'GitHub' },
                  { icon: IconBrandLinkedin, href: '#', label: 'LinkedIn' },
                  { icon: IconBrandTwitter, href: '#', label: 'Twitter' },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary/40 hover:scale-110 transition-all duration-300 group"
                    whileHover={{ y: -3 }}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" stroke={1.5} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Quick Links</h4>
              <div className="flex flex-col gap-3">
                {NAV.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    → {link.name}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Get in Touch</h4>
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white/80 text-sm font-medium">Karachi, Pakistan 🇵🇰</p>
                    <p className="text-white/40 text-xs mt-1">PKT (UTC+5)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white/80 text-sm font-medium">Mon - Sat</p>
                    <p className="text-white/40 text-xs mt-1">9 AM - 6 PM PKT</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4"
          >
            <p className="text-white/40 text-sm">
              © 2025 Roohia. All rights reserved.
            </p>
            <p className="text-white/30 text-xs font-mono">
              Built with ❤️ using Next.js · TypeScript · Framer Motion
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}