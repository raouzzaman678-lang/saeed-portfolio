import { motion } from 'framer-motion';

const containerVariants = (delay = 0, speed = 0.03) => ({
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: delay,
      staggerChildren: speed,
    },
  },
});

const charVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
};

const AnimatedText = ({
  text,
  className = '',
  delay = 0,
  speed = 0.03,
  as: Tag = 'h1',
}) => {
  // Split text into characters, preserving spaces
  const characters = text.split('');

  return (
    <Tag className={className}>
      <motion.span
        variants={containerVariants(delay, speed)}
        initial="hidden"
        animate="visible"
        aria-label={text}
        className="inline-block"
      >
        {characters.map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            variants={charVariants}
            className="inline-block"
            style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
};

export default AnimatedText;
