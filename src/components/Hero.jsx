import { motion } from 'framer-motion';
import { ArrowDown, Calendar, Phone } from 'lucide-react';
import cherylPhoto from '../assets/cheryl.jpg';
import styles from './Hero.module.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.backdrop} />

      <div className={styles.inner}>
        <div className={styles.content}>
          <motion.p
            className={styles.eyebrow}
            variants={fadeUp}
            custom={0}
            initial="hidden"
            animate="show"
          >
            Registered Representative &amp; Insurance Professional
          </motion.p>

          <motion.h1
            className={styles.headline}
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate="show"
          >
            Confidence for Today.
            <br />
            <em>Clarity for Tomorrow.</em>
          </motion.h1>

          <motion.p
            className={styles.subheadline}
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
          >
            Helping individuals, families, and business owners navigate
            important financial decisions with{' '}
            <em>care, confidence,</em> and a relationship-first approach.
          </motion.p>

          <motion.div
            className={styles.actions}
            variants={fadeUp}
            custom={3}
            initial="hidden"
            animate="show"
          >
            <a href="#contact" className={styles.btnPrimary}>
              <Calendar size={18} />
              Schedule a Consultation
            </a>
            <a href="#about" className={styles.btnSecondary}>
              Learn More
            </a>
          </motion.div>

          <motion.div
            className={styles.trust}
            variants={fadeUp}
            custom={4}
            initial="hidden"
            animate="show"
          >
            <span className={styles.trustBadge}>New York Life</span>
            <span className={styles.trustDivider} />
            <span className={styles.trustBadge}>FINRA Member</span>
            <span className={styles.trustDivider} />
            <span className={styles.trustBadge}>SIPC Member</span>
          </motion.div>
        </div>

        <motion.div
          className={styles.portraitWrap}
          initial={{ opacity: 0, scale: 0.95, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className={styles.portraitFrame}>
            <img
              src={cherylPhoto}
              alt="Cheryl Wilkins — Registered Representative & Insurance Professional, New York Life"
              className={styles.portraitImg}
            />
            <a href="tel:+13175808250" className={styles.floatingCard}>
              <Phone size={16} />
              <span>Ready to Talk?</span>
            </a>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className={styles.scroll}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        aria-label="Scroll to learn more"
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
