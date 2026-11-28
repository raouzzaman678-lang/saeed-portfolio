import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Clock, Layers, Sparkles, ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, isOpen, onClose }) {
  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  const isCompleted = project.statusType === 'completed';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl rounded-3xl p-1 bg-gradient-to-b from-blue-500/40 via-purple-500/25 to-slate-900 border border-slate-800 shadow-[0_0_60px_rgba(59,130,246,0.2)] my-8 z-10"
          >
            <div className="rounded-[22px] bg-slate-950/95 p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
              
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold ${
                      isCompleted
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Completed Project</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-3.5 h-3.5 animate-pulse" />
                        <span>Work in Progress</span>
                      </>
                    )}
                  </span>
                  <span className="text-xs font-mono text-slate-500 uppercase">
                    {project.category}
                  </span>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Title & Subtitle */}
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {project.title}
              </h2>
              <p className="text-sm font-semibold text-gradient mt-1 mb-4">
                {project.subtitle}
              </p>

              {/* Comprehensive Description */}
              <div className="space-y-4 text-slate-300 text-sm leading-relaxed mb-6">
                <p>{project.longDescription || project.description}</p>
              </div>

              {/* Architecture Overview */}
              {project.architecture && (
                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 mb-6">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase text-blue-400 font-semibold mb-2">
                    <Layers className="w-4 h-4" />
                    <span>Technical Architecture</span>
                  </div>
                  <p className="text-xs font-mono text-slate-300">
                    {project.architecture}
                  </p>
                </div>
              )}

              {/* Key Deliverables / Functional Capabilities */}
              {project.keyFeatures && (
                <div className="mb-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>Verified Project Capabilities</span>
                  </h4>
                  <ul className="space-y-2">
                    {project.keyFeatures.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technology Badges */}
              <div className="mb-6">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-2.5">
                  Applied Tech Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-mono rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-slate-800/80">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:border-blue-500/50 hover:text-white transition-all duration-300"
                >
                  <GithubIcon className="w-4 h-4" />
                  GitHub Repository
                </a>

                {project.live && project.live !== '#' ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-md shadow-blue-500/25 transition-all duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Launch Live Demo
                  </a>
                ) : (
                  <span className="text-xs font-mono text-slate-500 px-3 py-2 rounded-lg bg-slate-900/50 border border-slate-800">
                    {isCompleted ? '🖥️ Desktop / Simulation Project' : '⚡ Under Active Development'}
                  </span>
                )}

                <button
                  onClick={onClose}
                  className="ml-auto px-4 py-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                >
                  Close Window ✕
                </button>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
