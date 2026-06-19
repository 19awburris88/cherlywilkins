import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Heart, Users } from 'lucide-react';
import cherylPhoto from '../assets/cheryl2.jpg';
import styles from './About.module.css';

const stats = [
  { icon: Award, label: 'Years of Experience', value: '8+' },
  { icon: Users, label: 'Families Served', value: '500+' },
  { icon: Heart, label: 'Relationship First', value: 'Always' },
];

function StatCard({ icon: Icon, label, value, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px 0px' });

  return (
    <motion.div
      ref={ref}
      className={styles.stat}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className={styles.statIcon}>
        <Icon size={22} />
      </div>
      <div className={styles.statValue}>{value}</div>
      <div className={styles.statLabel}>{label}</div>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });

  return (
    <section id="about" className={styles.about}>
      <div className={styles.inner}>
        <div className={styles.imageCol}>
          <motion.div
            className={styles.imageWrap}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <img
              src={cherylPhoto}
              alt="Cheryl Wilkins — Financial Services Professional, New York Life Indianapolis"
              className={styles.portrait}
            />
            <div className={styles.imageBadge}>
              <span className={styles.badgeDot} />
              New York Life — Indianapolis
            </div>
          </motion.div>
        </div>

        <div className={styles.textCol} ref={ref}>
          <motion.p
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Meet Cheryl
          </motion.p>

          <motion.h2
            className={styles.heading}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A Trusted Advisor Who Puts{' '}
            <em>Relationships First</em>
          </motion.h2>

          <div className={styles.divider} />

          <motion.p
            className={styles.body}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Every financial journey is <em className={styles.accent}>unique</em> — and deeply personal.
            Whether you're protecting your family, planning for retirement, growing a business,
            or preparing a legacy for future generations, Cheryl believes the best financial
            conversations always begin with understanding{' '}
            <em className={styles.accent}>what matters most to you</em>.
          </motion.p>

          <motion.p
            className={styles.body}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Her approach is built on trust, education, and long-term relationships —
            helping clients navigate important decisions with confidence and clarity
            through every season of life.
          </motion.p>

          <motion.blockquote
            className={styles.pullQuote}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <span className={styles.openQuote}>"</span>
            I want to be the advisor you call first — not just at tax season,
            but at every important moment in your life.
            <span className={styles.closeQuote}>"</span>
          </motion.blockquote>

          <motion.a
            href="#contact"
            className={styles.cta}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Start a Conversation →
          </motion.a>
        </div>
      </div>

      <div className={styles.stats}>
        {stats.map((s, i) => (
          <StatCard key={s.label} {...s} delay={i * 0.1 + 0.2} />
        ))}
      </div>
    </section>
  );
}
