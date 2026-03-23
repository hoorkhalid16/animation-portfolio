import { motion } from 'framer-motion';
import { pageTransition, smoothTransition } from '../../utils/motion.js';

const PageShell = ({ children, className = '' }) => (
  <motion.section
    className={`page-shell ${className}`.trim()}
    variants={pageTransition}
    initial="initial"
    animate="animate"
    exit="exit"
    transition={smoothTransition}
  >
    {children}
  </motion.section>
);

export default PageShell;

