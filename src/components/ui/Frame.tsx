import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

type FrameProps = {
  children: React.ReactNode;
  className?: string;
  /** highlighted state, e.g. the open FAQ item */
  active?: boolean;
};

/**
 * Information box with a clear edge: lifts under the mouse while a light follows the pointer along
 * its border. Colours and shadows are .frame / .frame-glow in index.css.
 */
const Frame: React.FC<FrameProps> = ({ children, className = '', active = false }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const glow = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, var(--frame-glow), transparent 75%)`;

  return (
    <motion.div
      className={`frame relative ${className}`}
      data-active={active}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - rect.left);
        y.set(e.clientY - rect.top);
      }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
    >
      {children}
      <motion.span aria-hidden="true" className="frame-glow" style={{ background: glow }} />
    </motion.div>
  );
};

export default Frame;
