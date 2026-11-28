import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', hover = true }) => {
  const baseStyles =
    'rounded-2xl p-6 bg-[rgba(15,23,42,0.6)] backdrop-blur-xl border border-[rgba(148,163,184,0.1)]';

  if (!hover) {
    return (
      <div className={`${baseStyles} ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{
        scale: 1.02,
        borderColor: 'rgba(59, 130, 246, 0.3)',
        boxShadow: '0 0 30px rgba(59, 130, 246, 0.1), 0 0 60px rgba(139, 92, 246, 0.05)',
      }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`${baseStyles} transition-colors duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
