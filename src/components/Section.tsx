import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  invert?: boolean;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  invert = false,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={align === 'center' ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}
    >
      <p className={['eyebrow mb-6', invert ? '!text-accent-light' : ''].join(' ')}>
        {eyebrow}
      </p>
      <h2
        className={[
          'h-display text-[36px] sm:text-[48px] lg:text-[60px]',
          invert ? 'text-white' : 'text-ink',
        ].join(' ')}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={[
            'mt-6 text-lg leading-relaxed',
            invert ? 'text-white/80' : 'text-muted',
          ].join(' ')}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FadeIn({ children, delay = 0, className }: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
