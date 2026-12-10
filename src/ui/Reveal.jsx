import { motion, useReducedMotion } from 'framer-motion';

const starts = {
  left: { x: -24 },
  right: { x: 24 },
  below: { y: 22 },
  above: { y: -18 },
};

export default function Reveal({ as = 'div', from = 'below', children, ...props }) {
  const reduceMotion = useReducedMotion();
  const Element = motion[as];

  return (
    <Element
      {...props}
      initial={reduceMotion ? false : { opacity: 0, ...starts[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 1.2, ease: [0.36, 0.08, 0.24, 1] }}
    >
      {children}
    </Element>
  );
}
