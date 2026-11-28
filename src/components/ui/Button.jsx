import { motion } from 'framer-motion';

const variants = {
  primary:
    'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:brightness-110 shadow-lg shadow-blue-500/25',
  secondary:
    'bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 hover:text-white',
  outline:
    'bg-transparent text-blue-400 border border-blue-500 hover:bg-blue-500/10',
};

const sizes = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-2.5 text-base gap-2',
  lg: 'px-8 py-3.5 text-lg gap-2.5',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  icon,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 cursor-pointer';

  const combinedStyles = `${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  const content = (
    <>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className={combinedStyles}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={combinedStyles}
      {...props}
    >
      {content}
    </motion.button>
  );
};

export default Button;
