'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const NAV = [
  { name: 'About',    href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Work',     href: '#projects' },
  { name: 'Skills',   href: '#skills' },
  { name: 'Contact',  href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/80 backdrop-blur-2xl shadow-lg border-b border-gray-200/50' : 'bg-white/60 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#home"
            className="flex items-center gap-2 sm:gap-3 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center text-white font-black text-base sm:text-lg shadow-lg group-hover:shadow-xl transition-shadow"
              whileHover={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
            >
              R
            </motion.div>
            <span className="font-display font-black text-lg sm:text-xl tracking-tight">
              Roohia<span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">.</span>
            </span>
          </motion.a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="relative px-3 lg:px-4 py-2 text-sm font-semibold text-gray-700 hover:text-primary transition-colors group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(124,58,237,0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="relative px-5 lg:px-6 py-2.5 bg-gradient-to-r from-primary to-accent text-white font-bold text-sm rounded-xl overflow-hidden group"
            >
              <span className="relative z-10 flex items-center gap-2">
                Hire Me
                <Sparkles className="w-4 h-4" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={false}
              />
            </motion.a>
          </div>

          {/* Mobile Hamburger Button - Enhanced */}
          <motion.button
            onClick={() => setOpen(!open)}
            className="md:hidden relative w-11 h-11 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/20 flex items-center justify-center hover:border-primary transition-all shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <motion.span
                animate={open ? { rotate: 45, y: 8, backgroundColor: '#7c3aed' } : { rotate: 0, y: 0, backgroundColor: '#1f2937' }}
                transition={{ duration: 0.3 }}
                className="w-full h-0.5 rounded-full"
              />
              <motion.span
                animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.2 }}
                className="w-full h-0.5 bg-gray-900 rounded-full"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -8, backgroundColor: '#7c3aed' } : { rotate: 0, y: 0, backgroundColor: '#1f2937' }}
                transition={{ duration: 0.3 }}
                className="w-full h-0.5 rounded-full"
              />
            </div>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu - Redesigned */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[85%] max-w-sm bg-white md:hidden shadow-2xl"
            >
              {/* Gradient Header */}
              <div className="relative h-32 bg-gradient-to-br from-primary via-accent to-secondary overflow-hidden">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl"
                />

                {/* Close Button */}
                <motion.button
                  onClick={() => setOpen(false)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 90, backgroundColor: 'rgba(255,255,255,0.3)' }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>

                {/* Logo in Header */}
                <div className="absolute bottom-4 left-6 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white font-black text-xl shadow-lg">
                    R
                  </div>
                  <div>
                    <p className="font-display font-black text-white text-xl">Roohia</p>
                    <p className="text-white/80 text-xs font-medium">Full-Stack Developer</p>
                  </div>
                </div>
              </div>

              {/* Menu Content */}
              <div className="flex flex-col h-[calc(100%-8rem)] justify-between p-6">
                {/* Navigation Links */}
                <nav className="space-y-2">
                  {NAV.map((item, i) => (
                    <motion.a
                      key={item.name}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1, type: 'spring' }}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between px-4 py-4 rounded-2xl hover:bg-gradient-to-r hover:from-primary/5 hover:to-accent/5 transition-all"
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="text-xl font-display font-black text-gray-900 group-hover:text-primary transition-colors">
                        {item.name}
                      </span>
                      <motion.svg
                        className="w-5 h-5 text-gray-400 group-hover:text-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        initial={{ x: 0 }}
                        whileHover={{ x: 5 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </motion.svg>
                    </motion.a>
                  ))}
                </nav>

                {/* Bottom Section */}
                <div className="space-y-4">
                  {/* CTA Button */}
                  <motion.a
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Hire Me</span>
                    <Sparkles className="w-4 h-4" />
                  </motion.a>

                  {/* Social Links or Additional Info */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="text-center"
                  >
                    <p className="text-xs text-gray-500">Available for freelance work</p>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-xs text-green-600 font-semibold">Online</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}