import React from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  ArrowRight,
  Download,
  Terminal,
  Code2,
  Cpu,
  BrainCircuit,
  GraduationCap
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import avatarImg from '../assets/images/abiha_malik_avatar_1786211507346.jpg';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-slate-50/50 dark:bg-slate-950">
      {/* Background Subtle Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-slate-200/30 dark:bg-slate-800/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold tracking-wide shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for AI & Software Engineering Roles</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-none">
                Hi, I'm <span className="text-slate-900 dark:text-slate-100">Abiha Malik</span>
              </h1>
              <p className="text-lg sm:text-xl font-bold text-slate-700 dark:text-slate-300">
                {PERSONAL_INFO.title}
              </p>
            </div>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              B.S. CS student at <strong className="text-slate-900 dark:text-slate-100 font-semibold underline decoration-slate-300 dark:decoration-slate-700">UET Lahore</strong> building intelligent AI solutions, responsive web interfaces, and real-time networking software. Former AI & Frontend Intern at CodeAlpha.
            </p>

            {/* Quick Info Chips */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-medium text-slate-800 dark:text-slate-200 shadow-xs">
                <GraduationCap className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                UET Lahore (2024 - Present)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-medium text-slate-800 dark:text-slate-200 shadow-xs">
                <MapPin className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                Lahore, Pakistan
              </span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shadow-xs"
              >
                <Mail className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                {PERSONAL_INFO.email}
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3">
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl font-bold text-white dark:text-slate-900 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="px-6 py-3.5 rounded-xl font-bold text-slate-800 dark:text-slate-100 bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 shadow-xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                <span>Interactive CV</span>
              </button>

              <a
                href="#contact"
                className="px-6 py-3.5 rounded-xl font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 transition-all flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Handles Bar */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-4 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2 font-medium">
                <span className="w-2 h-2 rounded-full bg-slate-700 dark:bg-slate-300" />
                <span>Handle: <strong className="text-slate-900 dark:text-slate-100 font-semibold">{PERSONAL_INFO.handle}</strong></span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-2 font-medium">
                <span>Phone: <a href={`tel:${PERSONAL_INFO.phone}`} className="text-slate-900 dark:text-slate-100 hover:underline font-semibold">{PERSONAL_INFO.phone}</a></span>
              </div>
            </div>
          </motion.div>

          {/* Right Image / Tech Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Main Card Frame */}
              <div className="relative bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-300 dark:border-slate-800 shadow-2xl space-y-6">
                {/* Avatar Box */}
                <div className="relative overflow-hidden rounded-2xl aspect-square bg-slate-100 dark:bg-slate-800 group border border-slate-200 dark:border-slate-700">
                  <img
                    src={avatarImg}
                    alt="Abiha Malik CS Engineer Avatar"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-90" />
                  
                  {/* Overlay Badge */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-2.5">
                      <BrainCircuit className="w-5 h-5 text-slate-800 dark:text-slate-200" />
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white">AI & ML Developer</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Search Algorithms & CSP</div>
                      </div>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold border border-slate-200 dark:border-slate-700">
                      UET Lahore
                    </span>
                  </div>
                </div>

                {/* Floating Tech Stack Badges */}
                <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                    <div className="font-bold text-slate-900 dark:text-slate-100">Python & C++</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Core Logic</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                    <div className="font-bold text-slate-900 dark:text-slate-100">HTML/CSS/JS</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Frontend</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                    <div className="font-bold text-slate-900 dark:text-slate-100">SQL & DBMS</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Databases</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
