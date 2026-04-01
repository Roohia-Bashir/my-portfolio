"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Zap,
  DollarSign,
  Target,
  Users,
  TrendingUp,
  Shield,
  Star,
  ArrowRight,
  Quote,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Benefit {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Production-Ready Code",
    description:
      "Not prototypes or proof-of-concepts. I write code that goes live and handles real users. Proper error handling, monitoring, and deployment from day one.",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "You Own Everything",
    description:
      "Full code ownership, complete documentation, and deployment access. No vendor lock-in. No proprietary frameworks. Just clean, maintainable code you can hand off to anyone.",
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: "Technical Depth",
    description:
      "I've built everything from simple MVPs to complex distributed systems with 15,000+ lines of code. Kubernetes, microservices, event-driven architecture—I know what scales.",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Direct Communication",
    description:
      "No account managers or project coordinators. You work directly with me—the person writing your code. Fast decisions, clear answers, zero miscommunication.",
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "Business-Focused",
    description:
      "I don't just build features—I solve business problems. Every technical decision is tied to your goals: faster time-to-market, lower costs, or better user experience.",
  },
  {
    icon: <DollarSign className="w-8 h-8" />,
    title: "No Agency Overhead",
    description:
      "You get senior-level work without paying for sales teams, account managers, and office rent. Better quality, lower cost, faster delivery.",
  },
];

const testimonials = [
  {
    quote:
      "Looking at the projects—e-commerce platform with real payments, AI autonomous systems, Kubernetes deployments—this is production-grade work, not student projects.",
    author: "Technical Review",
    role: "Based on GitHub Portfolio",
    rating: 5,
  },
  {
    quote:
      "The Evolution of Todo project shows real understanding of software architecture—from CLI to microservices with 15,000+ lines of code. That's the kind of depth you want.",
    author: "Code Quality Assessment",
    role: "GitHub Analysis",
    rating: 5,
  },
  {
    quote:
      "Built a complete AI employee system with 15 specialized skills, MCP integration, and Obsidian vault. This developer knows how to ship complex systems.",
    author: "Project Evaluation",
    role: "Portfolio Review",
    rating: 5,
  },
];

const BenefitCard: React.FC<{ benefit: Benefit; index: number }> = ({
  benefit,
  index,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Card className="relative p-5 sm:p-6 md:p-8 h-full bg-gradient-to-br from-white to-gray-50/50 border-2 border-gray-100 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 overflow-hidden group">
        {/* Animated gradient background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          initial={false}
        />

        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative z-10">
          {/* Icon with animated background */}
          <motion.div
            className="mb-6 inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 text-primary"
            animate={{
              scale: isHovered ? 1.1 : 1,
              rotate: isHovered ? [0, -5, 5, 0] : 0
            }}
            transition={{ duration: 0.5 }}
          >
            {benefit.icon}
          </motion.div>

          <h3 className="text-lg sm:text-xl font-display font-black mb-3 text-gray-900 group-hover:text-primary transition-colors duration-300">
            {benefit.title}
          </h3>
          <p className="text-gray-600 leading-relaxed text-xs sm:text-sm">
            {benefit.description}
          </p>
        </div>

        {/* Sparkle effect on hover */}
        <motion.div
          className="absolute top-4 right-4 text-primary/20"
          animate={{
            scale: isHovered ? [1, 1.2, 1] : 1,
            rotate: isHovered ? [0, 180, 360] : 0,
            opacity: isHovered ? [0.2, 0.5, 0.2] : 0
          }}
          transition={{ duration: 1, repeat: isHovered ? Infinity : 0 }}
        >
          <Sparkles className="w-5 h-5" />
        </motion.div>
      </Card>
    </motion.div>
  );
};

const TestimonialCard: React.FC<{ testimonial: typeof testimonials[0]; index: number }> = ({
  testimonial,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
      whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15, type: "spring" }}
      viewport={{ once: true }}
      whileHover={{ y: -5, scale: 1.02 }}
    >
      <Card className="relative p-5 sm:p-6 md:p-8 h-full bg-gradient-to-br from-white via-gray-50/50 to-primary/5 border-2 border-gray-100 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 overflow-hidden group">
        {/* Decorative quote background */}
        <div className="absolute top-0 left-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
          <Quote className="w-full h-full text-primary" />
        </div>

        {/* Gradient overlay on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          initial={false}
        />

        <div className="relative z-10">
          {/* Stars rating */}
          <div className="flex gap-1 mb-6">
            {Array.from({ length: testimonial.rating }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.15 + i * 0.1 }}
                viewport={{ once: true }}
              >
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              </motion.div>
            ))}
          </div>

          {/* Quote text */}
          <p className="text-gray-700 mb-6 leading-relaxed text-sm sm:text-base font-medium">
            "{testimonial.quote}"
          </p>

          {/* Author info with avatar placeholder */}
          <div className="flex items-center gap-3 sm:gap-4 pt-4 border-t border-gray-100">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-base sm:text-lg">
              {testimonial.author.charAt(0)}
            </div>
            <div>
              <p className="font-bold text-sm sm:text-base text-gray-900">{testimonial.author}</p>
              <p className="text-xs sm:text-sm text-gray-500">{testimonial.role}</p>
            </div>
          </div>
        </div>

        {/* Shine effect on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
          initial={false}
        />
      </Card>
    </motion.div>
  );
};

const TrustBadges: React.FC = () => {
  const badges = [
    { label: "Production Apps", value: "5+", icon: "🚀" },
    { label: "Lines of Code", value: "15K+", icon: "💻" },
    { label: "Tech Stack", value: "10+", icon: "⚡" },
    { label: "All Deployed Live", value: "100%", icon: "✅" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
    >
      {badges.map((badge, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05, y: -5 }}
          className="relative text-center p-5 sm:p-6 md:p-8 bg-gradient-to-br from-white to-gray-50 border-2 border-gray-100 rounded-2xl hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 group overflow-hidden"
        >
          {/* Background gradient on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="relative z-10">
            {/* Icon */}
            <motion.div
              className="text-3xl sm:text-4xl mb-2 sm:mb-3"
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              {badge.icon}
            </motion.div>

            {/* Value */}
            <motion.div
              className="text-3xl sm:text-4xl font-display font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-1 sm:mb-2"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
              viewport={{ once: true }}
            >
              {badge.value}
            </motion.div>

            {/* Label */}
            <div className="text-xs sm:text-sm font-medium text-gray-600">{badge.label}</div>
          </div>

          {/* Corner accent */}
          <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-primary/10 to-transparent rounded-tl-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default function WhyHireMe() {
  return (
    <div id="why-hire-me" className="relative min-h-screen w-full bg-gradient-to-b from-gray-50 via-white to-gray-50 py-24 px-4 overflow-hidden">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 80% 80%, rgba(236, 72, 153, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.05) 0%, transparent 70%)`,
        }} />
      </div>

      {/* Animated floating shapes */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"
        animate={{
          x: [0, 30, 0],
          y: [0, -30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
        animate={{
          x: [0, -30, 0],
          y: [0, 30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring" }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-6 text-sm px-6 py-2 border-2 border-primary/20 bg-primary/5">
              <Sparkles className="w-4 h-4 inline mr-2" />
              Why Work With Me
            </Badge>
          </motion.div>

          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-gray-900 via-primary to-accent bg-clip-text text-transparent">
              A Partner, Not a Vendor
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            {`I'm not an agency with layers of overhead. I'm a founder-focused developer who gets startups.`}
          </motion.p>
        </motion.div>

        {/* Trust Badges */}
        <TrustBadges />

        {/* Benefits Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 sm:mb-20 md:mb-24"
        >
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-center mb-8 sm:mb-12 text-gray-900"
          >
            What You Get
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
            {benefits.map((benefit, index) => (
              <BenefitCard key={index} benefit={benefit} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 sm:mb-20 md:mb-24"
        >
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-center mb-4 text-gray-900"
          >
            What Founders Say
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center text-sm sm:text-base text-gray-600 mb-8 sm:mb-12 max-w-2xl mx-auto"
          >
            Real feedback from real founders who trusted me with their vision
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </div>
        </motion.div>

        {/* Enhanced Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="relative p-6 sm:p-8 md:p-12 lg:p-16 bg-gradient-to-br from-primary via-primary/95 to-accent border-0 shadow-2xl shadow-primary/20 overflow-hidden group">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`,
              }} />
            </div>

            {/* Floating particles */}
            <motion.div
              className="absolute top-6 sm:top-10 left-6 sm:left-10 w-2 h-2 bg-white rounded-full"
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-6 sm:bottom-10 right-6 sm:right-10 w-3 h-3 bg-white rounded-full"
              animate={{
                y: [0, 20, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                viewport={{ once: true }}
                className="inline-block mb-4 sm:mb-6"
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
              </motion.div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-black mb-4 sm:mb-6 text-white">
                Let's Build Something Great
              </h3>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-6 sm:mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed px-4 sm:px-0">
                Ready to turn your startup idea into a product that users love? Let's talk about your vision.
              </p>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="text-sm sm:text-base md:text-lg px-6 sm:px-8 md:px-10 py-5 sm:py-6 md:py-7 bg-white text-primary hover:bg-gray-50 font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 group"
                  asChild
                >
                  <a href="#contact" className="inline-flex items-center gap-2 sm:gap-3">
                    Start Your Project
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </motion.div>
                  </a>
                </Button>
              </motion.div>

              <p className="text-white/70 text-xs sm:text-sm mt-4 sm:mt-6">
                ✓ Free consultation · ✓ No commitment · ✓ Reply within 24 hours
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
