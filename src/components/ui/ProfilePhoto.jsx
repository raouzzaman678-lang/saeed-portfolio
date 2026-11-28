import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Sparkles } from 'lucide-react';

export default function ProfilePhoto({
  size = 'md',
  className = '',
  showUploadHint = true,
  showBadge = true,
}) {
  const [imgError, setImgError] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  // Size variations
  const sizeClasses = {
    sm: 'w-20 h-20 sm:w-24 sm:h-24',
    md: 'w-36 h-36 sm:w-44 sm:h-44',
    lg: 'w-52 h-52 sm:w-60 sm:h-60',
    xl: 'w-64 h-64 sm:w-72 sm:h-72',
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Subtle 3D tilt range: -10 to 10 deg
    setRotate({
      x: -(y / (rect.height / 2)) * 10,
      y: (x / (rect.width / 2)) * 10,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      className={`relative inline-block select-none shrink-0 ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: rotate.x,
        rotateY: rotate.y,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      style={{ perspective: 1000 }}
    >
      {/* Outer Glow Halo */}
      <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 opacity-60 blur-lg animate-pulse" />

      {/* Premium Circular Frame with Blue/Purple Gradient Border */}
      <div className={`relative ${sizeClasses[size] || sizeClasses.md} rounded-full p-[3px] bg-gradient-to-tr from-blue-500 via-purple-500 to-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.35)] transition-shadow duration-300 hover:shadow-[0_0_45px_rgba(139,92,246,0.5)]`}>
        {/* Inner Container */}
        <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-950 flex items-center justify-center">
          {!imgError ? (
            <img
              src="/images/profile.png"
              alt="M. Saeed Uz Zaman"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover rounded-full transition-transform duration-500 hover:scale-105"
            />
          ) : (
            /* Professional Fallback Placeholder */
            <div className="w-full h-full flex flex-col items-center justify-center p-2.5 bg-gradient-to-b from-slate-900 to-slate-950 text-center">
              {size === 'sm' ? (
                <>
                  <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-white mt-1">SZ</span>
                </>
              ) : (
                <>
                  <div className="relative mb-2">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-inner">
                      <User className="w-7 h-7 sm:w-8 sm:h-8" />
                    </div>
                    <Sparkles className="w-4 h-4 text-purple-400 absolute -top-1 -right-1" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-white tracking-wide">
                    M. Saeed Uz Zaman
                  </span>
                  <span className="text-[10px] text-blue-400 font-mono mt-0.5">
                    Software Engineer
                  </span>
                  {showUploadHint && (
                    <span className="text-[9px] text-slate-500 font-mono mt-2 px-2 py-0.5 rounded bg-slate-900/80 border border-slate-800">
                      place profile.png in public/images/
                    </span>
                  )}
                </>
              )}
            </div>
          )}

          {/* Subtle Ambient Vignette */}
          <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_12px_rgba(3,7,18,0.5)]" />
        </div>
      </div>

      {/* Cyber Status Indicator Badge (Only for larger sizes or when enabled) */}
      {showBadge && size !== 'sm' && (
        <div className="absolute -bottom-1 -right-1 z-10 px-2.5 py-1 rounded-full bg-slate-950 border border-blue-500/40 backdrop-blur-md shadow-lg flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-slate-300 font-semibold">SE // 8th Sem</span>
        </div>
      )}
    </motion.div>
  );
}
