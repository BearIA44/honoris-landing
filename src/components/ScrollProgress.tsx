import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0%' }}
      className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none bg-gradient-to-r from-accent-light via-accent to-accent-light shadow-[0_0_8px_rgba(79,70,229,0.45)]"
    />
  );
}
