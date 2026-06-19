import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Calendar } from 'lucide-react';
import styles from './CTABanner.module.css';

export default function CTABanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });

  return (
    <section className={styles.section}>
      <div className={styles.bg} />
      <motion.div
        ref={ref}
        className={styles.inner}
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <p className={styles.eyebrow}>Ready to Begin?</p>

        <h2 className={styles.heading}>
          Let's Start the Conversation
        </h2>

        <p className={styles.body}>
          Whether you're reviewing your current strategy, navigating a life change,
          or just starting to think about your financial future — Cheryl is ready to
          help you explore your options with clarity and confidence.
        </p>

        <div className={styles.actions}>
          <a href="#contact" className={styles.btnPrimary}>
            <Calendar size={18} />
            Schedule a Consultation
          </a>
          <a href="#about" className={styles.btnSecondary}>
            Learn More About Cheryl
          </a>
        </div>
      </motion.div>
    </section>
  );
}
