import React from 'react';
import { motion } from 'motion/react';
import {
  UserCheck,
  Brain,
  Code2,
  Database,
  Award,
  Users,
  CheckCircle2,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const highlights = [
    {
      title: 'B.S. Computer Science Student',
      desc: 'Enrolled at University of Engineering and Technology (UET), Lahore (2024 - Present).',
      icon: BookOpen,
      color: 'text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700',
    },
    {
      title: 'AI & ML Solutions',
      desc: 'Hands-on experience developing multi-algorithm search solvers, machine learning pipelines, and heuristic evaluations.',
      icon: Brain,
      color: 'text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700',
    },
    {
      title: 'Responsive Web Interfaces',
      desc: 'Frontend development intern at CodeAlpha building user-friendly UI/UX with clean HTML, CSS, and modern JavaScript.',
      icon: Code2,
      color: 'text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700',
    },
    {
      title: 'Event Management & Leadership',
      desc: 'Event Management Director for MUN Society at UET NC, leading teams in organizing large-scale academic conferences.',
      icon: Users,
      color: 'text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700',
    },
  ];

  return (
    <section id="about" className="py-20 bg-slate-50/80 dark:bg-slate-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 text-xs font-bold uppercase tracking-wider shadow-xs">
            <UserCheck className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Passionate CS Engineer & Problem Solver
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Combining core algorithmic rigor with creative frontend design and organizational leadership.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Main Bio Box */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 bg-white dark:bg-slate-800/90 rounded-2xl p-8 border border-slate-200/80 dark:border-slate-700/80 shadow-md space-y-6"
          >
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-700 pb-4">
              <div className="w-12 h-12 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 flex items-center justify-center font-bold text-xl shadow-md">
                AM
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Abiha Malik</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold">
                  Computer Science Student @ UET Lahore
                </p>
              </div>
            </div>

            <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed">
              {PERSONAL_INFO.aboutBio}
            </p>

            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Core Academic & Engineering Pillars
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-800 dark:text-slate-200 shrink-0" />
                  <span>Artificial Intelligence & ML</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-800 dark:text-slate-200 shrink-0" />
                  <span>Data Structures & Analysis</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-800 dark:text-slate-200 shrink-0" />
                  <span>Relational SQL & DBMS</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-800 dark:text-slate-200 shrink-0" />
                  <span>Responsive Web Engineering</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-800 dark:text-slate-200 shrink-0" />
                  <span>Socket Programming & Networking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-800 dark:text-slate-200 shrink-0" />
                  <span>MUN Society Event Leadership</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right Cards Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-800/90 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-shadow space-y-3"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
