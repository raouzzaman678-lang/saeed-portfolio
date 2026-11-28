import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  ExternalLink,
  FileText,
  AlertCircle,
  GraduationCap,
} from 'lucide-react';
import { personalInfo, cvConfig, coreSkills } from '../../constants';

export default function CVModal({ isOpen, onClose }) {
  const [fileExists, setFileExists] = useState(null);
  const [loading, setLoading] = useState(true);

  const cvPath = cvConfig.path;

  // Check if PDF file is available on disk
  useEffect(() => {
    if (!isOpen) return;

    let isMounted = true;

    fetch(cvPath, { method: 'HEAD' })
      .then((res) => {
        if (!isMounted) return;
        // If content-type or status is 200, file exists
        if (res.ok && res.status === 200) {
          const contentType = res.headers.get('content-type');
          // If it returned index.html fallback (SPA routing), it's not a real PDF
          if (contentType && contentType.includes('text/html')) {
            setFileExists(false);
          } else {
            setFileExists(true);
          }
        } else {
          setFileExists(false);
        }
      })
      .catch(() => {
        if (isMounted) setFileExists(false);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [isOpen, cvPath]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-modal-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-5xl h-[90vh] flex flex-col rounded-3xl bg-slate-950/95 border border-slate-800 shadow-[0_0_50px_rgba(59,130,246,0.15)] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3
                  id="cv-modal-title"
                  className="text-base sm:text-lg font-bold text-white flex items-center gap-2"
                >
                  Curriculum Vitae Preview
                  <span className="text-xs font-mono font-normal px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 hidden sm:inline">
                    {cvConfig.fileName}
                  </span>
                </h3>
                <p className="text-xs text-slate-400">
                  {personalInfo.name} — {personalInfo.title}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {fileExists && (
                <>
                  <a
                    href={cvPath}
                    download={cvConfig.displayName}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </a>
                  <a
                    href={cvPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
                    title="Open in new tab"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV modal"
                className="p-2 rounded-xl border border-slate-800 bg-slate-900 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-950/50">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center gap-4 text-slate-400">
                <div className="w-10 h-10 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
                <p className="text-sm font-mono">Checking CV document availability...</p>
              </div>
            ) : fileExists ? (
              <div className="w-full h-full min-h-[500px] rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-inner">
                <iframe
                  src={`${cvPath}#toolbar=1`}
                  title="M. Saeed Uz Zaman CV Document"
                  className="w-full h-full min-h-[600px] border-0"
                />
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto py-8 px-4">
                <div className="p-4 rounded-3xl bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-5 shadow-[0_0_30px_rgba(245,158,11,0.15)]">
                  <AlertCircle className="w-10 h-10" />
                </div>

                <h4 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  CV PDF File Not Found on Disk
                </h4>
                <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                  The portfolio is fully configured to preview and download your CV, but
                  the file has not yet been placed into the repository directory.
                </p>

                {/* Helpful path guidance box */}
                <div className="w-full text-left p-4 rounded-2xl bg-slate-900/80 border border-slate-800 mb-6">
                  <p className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400" />
                    How to make your CV live:
                  </p>
                  <ol className="space-y-2 text-xs text-slate-300 font-mono">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 font-bold">1.</span>
                      <span>
                        Save your CV file as:{' '}
                        <code className="text-amber-300 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                          {cvConfig.fileName}
                        </code>
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 font-bold">2.</span>
                      <span>
                        Place it in the folder:{' '}
                        <code className="text-blue-300 bg-blue-500/10 px-1.5 py-0.5 rounded border border-blue-500/20">
                          public/files/
                        </code>
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 font-bold">3.</span>
                      <span>
                        Target path:{' '}
                        <code className="text-emerald-300 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                          public/files/Saeed-CV.pdf
                        </code>
                      </span>
                    </li>
                  </ol>
                </div>

                {/* Real Verified Academic & Technical Summary */}
                <div className="w-full text-left p-5 rounded-2xl bg-gradient-to-br from-blue-950/20 to-purple-950/20 border border-blue-500/20 mb-6">
                  <div className="flex items-center gap-2 text-xs font-mono text-blue-400 mb-3">
                    <GraduationCap className="w-4 h-4" />
                    <span>VERIFIED ACADEMIC & TECHNICAL SNAPSHOT</span>
                  </div>
                  <h5 className="text-base font-bold text-white mb-1">
                    {personalInfo.name}
                  </h5>
                  <p className="text-xs text-slate-300 mb-3">
                    {personalInfo.degree} ({personalInfo.academicLevel}) •{' '}
                    {personalInfo.university}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {coreSkills.map((s) => (
                      <span
                        key={s.name}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-900 border border-slate-700/60 text-slate-300"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`mailto:${personalInfo.email}?subject=Requesting%20CV%20-%20M.%20Saeed%20Uz%20Zaman`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg shadow-blue-500/20 transition-all"
                  >
                    Request CV via Direct Email
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-xl text-xs font-medium border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
