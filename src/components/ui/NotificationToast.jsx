import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const icons = {
  success: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
  error: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />,
  info: <Info className="w-5 h-5 text-blue-400 shrink-0" />,
};

const borders = {
  success: 'border-emerald-500/40 shadow-[0_0_25px_rgba(16,185,129,0.25)]',
  error: 'border-rose-500/40 shadow-[0_0_25px_rgba(244,63,94,0.25)]',
  info: 'border-blue-500/40 shadow-[0_0_25px_rgba(59,130,246,0.25)]',
};

export default function NotificationToast({
  show,
  onClose,
  type = 'info',
  title,
  message,
  action,
  autoCloseDuration = 4500,
}) {
  useEffect(() => {
    if (!show || !onClose) return;
    const timer = setTimeout(() => {
      onClose();
    }, autoCloseDuration);
    return () => clearTimeout(timer);
  }, [show, onClose, autoCloseDuration]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 max-w-md w-[calc(100vw-3rem)]"
        >
          <div
            className={`p-4 rounded-2xl bg-slate-950/90 backdrop-blur-xl border ${borders[type] || borders.info} text-white flex items-start gap-3.5`}
          >
            <div className="mt-0.5">{icons[type] || icons.info}</div>
            <div className="flex-1 min-w-0">
              {title && (
                <h4 className="text-sm font-semibold text-slate-100 mb-0.5">
                  {title}
                </h4>
              )}
              <p className="text-xs text-slate-300 leading-relaxed break-words">
                {message}
              </p>
              {action && <div className="mt-2.5">{action}</div>}
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close notification"
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
