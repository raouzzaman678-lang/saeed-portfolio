import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const SectionHeading = ({ title, subtitle, align = 'center' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const alignClasses = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`flex flex-col ${alignClasses} mb-16`}
    >
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-slate-400 text-base sm:text-lg max-w-2xl">
          {subtitle}
        </p>
      )}

      {/* Animated underline */}
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: '5rem' } : { width: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        className="mt-6 h-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
      />
    </motion.div>
  );
};

export default SectionHeading;
