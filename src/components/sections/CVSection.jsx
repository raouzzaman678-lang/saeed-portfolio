import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Download,
  Eye,
  Sparkles,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import CVModal from '../ui/CVModal';
import NotificationToast from '../ui/NotificationToast';
import { personalInfo, cvConfig, coreSkills } from '../../constants';

export default function CVSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, type: 'info', title: '', message: '' });

  const handleDownload = async (e) => {
    e?.preventDefault?.();
    try {
      const res = await fetch(cvConfig.path, { method: 'HEAD' });
      const contentType = res.headers.get('content-type');
      if (res.ok && res.status === 200 && (!contentType || !contentType.includes('text/html'))) {
        const link = document.createElement('a');
        link.href = cvConfig.path;
        link.download = cvConfig.displayName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setToast({
          show: true,
          type: 'success',
          title: 'Downloading CV',
          message: `Downloading ${cvConfig.displayName}...`,
        });
      } else {
        setToast({
          show: true,
          type: 'error',
          title: 'CV File Not Ready',
          message: `Please place ${cvConfig.fileName} in public/files/ to enable download. Opening preview instructions.`,
        });
        setIsModalOpen(true);
      }
    } catch {
      setToast({
        show: true,
        type: 'error',
        title: 'CV File Not Ready',
        message: `Please place ${cvConfig.fileName} in public/files/ to enable direct download.`,
      });
      setIsModalOpen(true);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut', staggerChildren: 0.15 },
    },
  };

  return (
    <section id="cv" className="py-20 md:py-28 px-4 relative overflow-hidden">
      {/* Subtle ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[600px] rounded-full bg-blue-600/10 blur-[150px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          title="Curriculum Vitae"
          subtitle="Qualifications & Credentials"
        />

        <motion.div
          ref={sectionRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mt-8 max-w-4xl mx-auto"
        >
          <GlassCard hover={false} className="relative p-6 sm:p-10 overflow-hidden border-slate-800/80 bg-slate-950/70">
            {/* Top decorative gradient bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600" />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Left Column: CV Overview */}
              <div className="md:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-mono text-blue-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>OFFICIAL RESUME // {personalInfo.academicLevel}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {personalInfo.name}
                </h3>

                <p className="text-base text-blue-400 font-medium">
                  {personalInfo.title}
                </p>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Final-year Software Engineering student at{' '}
                  <span className="text-white font-medium">
                    {personalInfo.university}
                  </span>
                  . Specializing in modern reactive frontends, robust Node.js and Python
                  APIs, and cross-platform mobile solutions.
                </p>

                {/* Key Skills Badges */}
                <div className="pt-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Core Technical Competencies:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {coreSkills.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-slate-800 text-slate-300"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Actions */}
              <div className="md:col-span-5 flex flex-col items-center md:items-end justify-center gap-4 border-t md:border-t-0 md:border-l border-slate-800/80 pt-6 md:pt-0 md:pl-8">
                <div className="w-full text-center md:text-right">
                  <span className="text-xs font-mono text-slate-400">Document Target</span>
                  <p className="text-sm font-semibold text-slate-200 mt-0.5 truncate">
                    {cvConfig.fileName}
                  </p>
                </div>

                {/* Download Button */}
                <button
                  type="button"
                  onClick={handleDownload}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg shadow-blue-500/25 transition-all duration-300 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download CV (PDF)
                </button>

                {/* Preview Button */}
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:bg-slate-800 hover:border-slate-600 transition-all duration-300 cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-blue-400" />
                  Preview CV Online
                </button>

                <p className="text-[11px] text-slate-500 text-center md:text-right">
                  PDF format • Configurable path: <code className="text-slate-400">/files/Saeed-CV.pdf</code>
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* CV Modal for Online Preview */}
      <CVModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Toast Notification */}
      <NotificationToast
        show={toast.show}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
        type={toast.type}
        title={toast.title}
        message={toast.message}
      />
    </section>
  );
}
