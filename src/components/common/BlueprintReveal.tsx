import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface BlueprintRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function BlueprintReveal({
  children,
  delay = 0,
  className = '',
}: BlueprintRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.42,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
