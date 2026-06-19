import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Landmark, Briefcase, Heart } from 'lucide-react';
import styles from './Services.module.css';

const services = [
  {
    icon: Shield,
    title: 'Family Protection',
    tagline: 'Protect what matters most.',
    body: 'Life insurance and protection strategies designed to help provide financial security for those you care about — so your family is supported no matter what life brings.',
    points: ['Life insurance exploration', 'Income protection conversations', 'Beneficiary planning guidance'],
  },
  {
    icon: Landmark,
    title: 'Retirement Readiness',
    tagline: 'Prepare for the future you envision.',
    body: 'Conversations focused on helping you prepare for long-term financial goals. Whether retirement is decades away or right around the corner, now is the right time to start.',
    points: ['Retirement income discussions', 'Long-term savings strategies', 'Social Security timing education'],
  },
  {
    icon: Briefcase,
    title: 'Business Solutions',
    tagline: 'Built for business owners.',
    body: 'Business owners have unique planning opportunities and responsibilities. Cheryl works with entrepreneurs and business owners to explore options that protect what they\'ve built.',
    points: ['Key person protection', 'Business continuity conversations', 'Owner and employee benefit options'],
  },
  {
    icon: Heart,
    title: 'Legacy Planning',
    tagline: 'Think beyond today.',
    body: 'Meaningful conversations about generational planning and what you want to leave behind. Legacy isn\'t just about wealth — it\'s about values, family, and long-term impact.',
    points: ['Generational planning conversations', 'Estate consideration discussions', 'Charitable giving strategies'],
  },
];

function ServiceCard({ icon: Icon, title, tagline, body, points, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px 0px' });

  return (
    <motion.div
      ref={ref}
      className={styles.card}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className={styles.cardTop}>
        <div className={styles.iconWrap}>
          <Icon size={24} />
        </div>
        <p className={styles.tagline}>{tagline}</p>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardBody}>{body}</p>
      </div>

      <div className={styles.cardBottom}>
        <ul className={styles.points}>
          {points.map((p) => (
            <li key={p} className={styles.point}>
              <span className={styles.bullet} />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });

  return (
    <section id="services" className={styles.section}>
      <div className={styles.inner}>
        <div ref={ref} className={styles.header}>
          <motion.p
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            How Cheryl Helps
          </motion.p>

          <motion.h2
            className={styles.heading}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Planning Conversations,
            <br />
            <em>Not Just Products</em>
          </motion.h2>

          <motion.p
            className={styles.subheading}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Every conversation starts with understanding your goals — then exploring
            options that align with your life, your priorities, and your timeline.
          </motion.p>
        </div>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} delay={i * 0.1 + 0.1} />
          ))}
        </div>

        <motion.div
          className={styles.footer}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <a href="#contact" className={styles.cta}>
            Schedule a Conversation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
