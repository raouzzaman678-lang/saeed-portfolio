import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Building2, BookOpen, CheckCircle2 } from 'lucide-react';
import { education } from '../../constants';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

export default function Education() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.18 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="education" className="py-20 md:py-32 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="Education"
          subtitle="Formal academic foundations at COMSATS University Islamabad"
        />

        <motion.div
          ref={sectionRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="relative"
        >
          {/* Vertical Glowing Timeline Line */}
          <div className="absolute left-6 md:left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500/20 shadow-[0_0_12px_rgba(59,130,246,0.3)]" />

          <div className="space-y-10">
            {education.map((entry, index) => (
              <motion.div key={index} variants={itemVariants} className="relative pl-14 md:pl-20">
                {/* Timeline Node Dot */}
                <div className="absolute left-4 md:left-6 top-6 -translate-x-1/2 w-6 h-6 rounded-full bg-slate-950 border-2 border-blue-400 flex items-center justify-center shadow-[0_0_18px_rgba(59,130,246,0.8)] z-10">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-ping" />
                </div>

                <GlassCard className="border-slate-800/90 hover:border-blue-500/50 p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                    {/* Icon container */}
                    <div className="p-3.5 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-blue-400 shrink-0 self-start shadow-inner">
                      <GraduationCap className="w-7 h-7" />
                    </div>

                    <div className="flex-1 min-w-0">
                      {/* Header & Badges */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                        <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                          {entry.degree}
                        </h3>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          {entry.level}
                        </span>
                      </div>

                      {/* University info */}
                      <div className="flex items-center gap-2 text-slate-300 font-medium text-sm md:text-base mb-3">
                        <Building2 className="w-4 h-4 text-purple-400 shrink-0" />
                        <span className="text-white font-semibold">{entry.institution}</span>
                      </div>

                      <p className="text-slate-300 text-sm leading-relaxed mb-5">
                        {entry.description}
                      </p>

                      {/* Coursework / Focus Areas */}
                      {entry.courses && (
                        <div className="pt-4 border-t border-slate-800/80">
                          <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-2.5 flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                            Core Academic Curriculum
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {entry.courses.map((course, i) => (
                              <div
                                key={i}
                                className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-900/90 text-slate-300 border border-slate-800"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                                <span className="truncate">{course}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Academic Standing Banner */}
                      <div className="mt-5 p-3 rounded-xl bg-blue-500/5 border border-blue-500/20 flex items-center justify-between text-xs font-mono text-blue-300">
                        <span>Higher Education Commission (HEC) Recognized</span>
                        <span className="text-slate-400">Campus: Vehari</span>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
