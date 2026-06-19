import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Handshake, BookOpen, Clock } from 'lucide-react';
import styles from './Approach.module.css';

const pillars = [
  {
    icon: Handshake,
    number: '01',
    title: 'Relationships',
    body: 'Every conversation begins with listening. Before talking solutions, Cheryl takes the time to understand your goals, your concerns, and what matters most to you and your family.',
  },
  {
    icon: BookOpen,
    number: '02',
    title: 'Education',
    body: 'Great financial decisions come from understanding your options. Cheryl is committed to helping you understand — not just recommending — so you feel confident in every conversation.',
  },
  {
    icon: Clock,
    number: '03',
    title: 'Long-Term Focus',
    body: 'Life changes. Priorities evolve. Cheryl builds relationships that grow with you — reviewing and revisiting your strategy as your life and goals change through every stage.',
  },
];

function Pillar({ icon: Icon, number, title, body, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px 0px' });

  return (
    <motion.div
      ref={ref}
      className={styles.pillar}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className={styles.pillarNumber}>{number}</div>
      <div className={styles.pillarIcon}>
        <Icon size={26} />
      </div>
      <h3 className={styles.pillarTitle}>{title}</h3>
      <p className={styles.pillarBody}>{body}</p>
    </motion.div>
  );
}

export default function Approach() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });

  return (
    <section id="approach" className={styles.section}>
      <div className={styles.inner}>
        <div ref={ref} className={styles.header}>
          <motion.p
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Why Clients Choose Cheryl
          </motion.p>

          <motion.h2
            className={styles.heading}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            A Different Kind of
            <br />
            <em>Financial Advisor</em>
          </motion.h2>

          <motion.p
            className={styles.subheading}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Cheryl's approach is grounded in three core commitments that shape every
            client relationship — from the very first conversation to decades down the road.
          </motion.p>
        </div>

        <div className={styles.pillars}>
          {pillars.map((p, i) => (
            <Pillar key={p.title} {...p} delay={i * 0.12 + 0.15} />
          ))}
        </div>

        <motion.div
          className={styles.quote}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <blockquote className={styles.quoteText}>
            "My goal isn't to sell you something — it's to help you understand your
            options so you can make the best decisions for your family."
          </blockquote>
          <p className={styles.quoteAttrib}>— Cheryl Wilkins</p>
        </motion.div>
      </div>
    </section>
  );
}
