import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, CheckCircle2, Calendar } from 'lucide-react';
import { experience } from '../../constants';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

const Experience = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="experience" className="py-20 md:py-32 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Experience" subtitle="Practical industry and project engagements in full-stack engineering" />

        <motion.div
          ref={sectionRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="relative"
        >
          {/* Vertical Glowing Timeline Line */}
          <div className="absolute left-6 md:left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-purple-500 via-indigo-500 to-blue-500/20" />

          <div className="space-y-10">
            {experience.map((entry, index) => (
              <motion.div key={index} variants={itemVariants} className="relative pl-14 md:pl-20">
                {/* Node Dot */}
                <div className="absolute left-4 md:left-6 top-6 -translate-x-1/2 w-5 h-5 rounded-full bg-slate-950 border-2 border-purple-400 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.6)]">
                  <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                </div>

                <GlassCard className="border-slate-800/90 hover:border-purple-500/40">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 shrink-0">
                      <Briefcase className="w-6 h-6" />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <h3 className="text-xl font-bold text-white tracking-tight">{entry.role}</h3>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-purple-500/10 text-purple-400 border border-purple-500/30">
                          <Calendar className="w-3 h-3" />
                          {entry.period}
                        </span>
                      </div>

                      <p className="text-slate-300 font-medium text-sm mb-3">
                        <span className="text-purple-300">{entry.company}</span>
                      </p>

                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        {entry.description}
                      </p>

                      {entry.highlights && entry.highlights.length > 0 && (
                        <div className="space-y-2 pt-3 border-t border-slate-800/70">
                          <span className="text-[11px] font-mono uppercase text-slate-500 tracking-wider">Key Contributions</span>
                          <ul className="space-y-2">
                            {entry.highlights.map((highlight, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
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
};

export default Experience;
