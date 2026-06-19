import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Baby, Home, TrendingUp, Sunset } from 'lucide-react';
import styles from './LifeEvents.module.css';

const events = [
  {
    icon: Baby,
    title: 'Starting a Family',
    desc: 'Bringing a child into the world changes everything. Let\'s talk about how to protect the people who matter most.',
    color: '#EAF2FF',
    iconColor: '#003DA5',
  },
  {
    icon: Home,
    title: 'Buying a Home',
    desc: 'One of life\'s biggest investments deserves a protection strategy to match. Let\'s explore your options.',
    color: '#f0fdf4',
    iconColor: '#16a34a',
  },
  {
    icon: TrendingUp,
    title: 'Growing a Business',
    desc: 'Business owners have unique planning needs. Let\'s discuss strategies built for entrepreneurs like you.',
    color: '#fff7ed',
    iconColor: '#ea580c',
  },
  {
    icon: Sunset,
    title: 'Planning Retirement',
    desc: 'The future you\'ve worked toward deserves careful preparation. Let\'s have a conversation about your goals.',
    color: '#fdf4ff',
    iconColor: '#9333ea',
  },
];

function EventCard({ icon: Icon, title, desc, color, iconColor, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px 0px' });

  return (
    <motion.div
      ref={ref}
      className={styles.card}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
    >
      <div className={styles.iconWrap} style={{ background: color }}>
        <Icon size={26} color={iconColor} />
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{desc}</p>
      <a href="#contact" className={styles.cardLink}>
        Let's Talk
        <span className={styles.arrow}>→</span>
      </a>
    </motion.div>
  );
}

export default function LifeEvents() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div ref={ref} className={styles.header}>
          <motion.p
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Life Happens
          </motion.p>

          <motion.h2
            className={styles.heading}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Let's Be Ready Together
          </motion.h2>

          <motion.p
            className={styles.subheading}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Major life events are the moments when financial conversations matter most.
            Wherever you are in your journey, Cheryl is ready to help.
          </motion.p>
        </div>

        <div className={styles.grid}>
          {events.map((e, i) => (
            <EventCard key={e.title} {...e} delay={i * 0.1 + 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}
