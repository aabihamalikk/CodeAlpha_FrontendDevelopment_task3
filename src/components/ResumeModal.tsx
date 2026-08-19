import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Printer,
  Copy,
  Check,
  Download,
  Mail,
  Phone,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Award,
  Sparkles
} from 'lucide-react';
import {
  PERSONAL_INFO,
  SKILLS_DATA,
  EXPERIENCE_DATA,
  EDUCATION_DATA,
  PROJECTS_DATA
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const text = `
${PERSONAL_INFO.name}
${PERSONAL_INFO.email} | ${PERSONAL_INFO.phone}
Handles: ${PERSONAL_INFO.handle} / ${PERSONAL_INFO.linkedinName}

SKILLS
${SKILLS_DATA.map((s) => `❖ ${s.name}`).join('\n')}

EDUCATION
${EDUCATION_DATA.map((e) => `❖ ${e.degree} | ${e.institution} (${e.period})`).join('\n')}

EXPERIENCE
${EXPERIENCE_DATA.map((e) => `❖ ${e.title} | ${e.organization} (${e.period})\n   ${e.description}`).join('\n')}

ACADEMIC PROJECTS
${PROJECTS_DATA.map((p) => `❖ ${p.title}\n   ${p.fullDesc}`).join('\n')}

POSITIONS OF RESPONSIBILITY
❖ Event Management Director | MUN Society, UET NC (Oct 2025 - Present)
   Organized and coordinated Model United Nations (MUN) conferences and society events.
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
        >
          {/* Modal Header Bar */}
          <div className="p-4 sm:p-6 bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-slate-800 dark:bg-slate-200" />
              <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg">
                Curriculum Vitae (CV) - Abiha Malik
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyText}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied Text!' : 'Copy Text CV'}</span>
              </button>

              <button
                onClick={handlePrint}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print CV</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Document Content View */}
          <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-slate-900 dark:text-slate-100 font-sans print:p-0">
            {/* CV Header */}
            <div className="border-b-2 border-slate-900 dark:border-slate-100 pb-4 space-y-2">
              <h1 className="text-3xl font-extrabold tracking-tight uppercase">
                {PERSONAL_INFO.name}
              </h1>
              <div className="text-sm text-slate-600 dark:text-slate-300 flex flex-wrap items-center gap-3 font-medium">
                <span>{PERSONAL_INFO.email}</span>
                <span>|</span>
                <span>{PERSONAL_INFO.phone}</span>
                <span>|</span>
                <span>{PERSONAL_INFO.handle}</span>
                <span>/</span>
                <span>{PERSONAL_INFO.linkedinName}</span>
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 pb-1">
                SKILLS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm">
                {SKILLS_DATA.map((s) => (
                  <div key={s.name} className="flex items-center gap-2">
                    <span className="text-slate-800 dark:text-slate-200 font-bold">❖</span>
                    <span className="font-semibold">{s.name}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">({s.category})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 pb-1">
                EDUCATION
              </h2>
              {EDUCATION_DATA.map((edu) => (
                <div key={edu.id} className="space-y-0.5 text-sm">
                  <div className="flex justify-between font-bold">
                    <span>❖ {edu.degree} | {edu.institution}</span>
                    <span className="text-slate-500 text-xs">({edu.period})</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Experience */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 pb-1">
                EXPERIENCE
              </h2>
              {EXPERIENCE_DATA.filter((e) => e.type === 'Internship').map((exp) => (
                <div key={exp.id} className="space-y-1 text-sm">
                  <div className="flex justify-between font-bold">
                    <span>❖ {exp.title} | {exp.organization}</span>
                    <span className="text-slate-500 text-xs">({exp.period})</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 pl-4">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Academic Projects */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 pb-1">
                ACADEMIC PROJECTS
              </h2>
              {PROJECTS_DATA.map((p) => (
                <div key={p.id} className="space-y-1 text-sm">
                  <div className="font-bold">❖ {p.title}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 pl-4 leading-relaxed">
                    {p.fullDesc}
                  </p>
                </div>
              ))}
            </div>

            {/* Position of Responsibility */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 pb-1">
                POSITION OF RESPONSIBILITY
              </h2>
              {EXPERIENCE_DATA.filter((e) => e.type === 'Leadership').map((l) => (
                <div key={l.id} className="space-y-1 text-sm">
                  <div className="flex justify-between font-bold">
                    <span>❖ {l.title} | {l.organization}</span>
                    <span className="text-slate-500 text-xs">({l.period})</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 pl-4">
                    {l.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
