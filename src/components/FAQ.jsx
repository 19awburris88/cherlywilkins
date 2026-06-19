import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import styles from './FAQ.module.css';

const faqs = [
  {
    q: 'What should I expect during our first conversation?',
    a: 'Our first conversation is about you — your goals, your concerns, and what matters most to you and your family. There\'s no pressure and no pitch. Cheryl believes the best financial strategies start with listening, so come ready to share and ask questions. This is the beginning of a relationship, not a transaction.',
  },
  {
    q: 'How often should I review my financial strategy?',
    a: 'Life changes — and your financial strategy should keep pace. Cheryl recommends an annual review at minimum, but any major life event (a new job, marriage, new child, business change, or approaching retirement) is a great reason to schedule a conversation. Staying current means staying protected.',
  },
  {
    q: 'Do you work with business owners?',
    a: 'Absolutely. Business owners have unique planning needs — from protecting key employees to planning for business continuity and their own retirement. Cheryl has experience working with entrepreneurs and small business owners to explore strategies that protect both their business and their personal financial wellbeing.',
  },
  {
    q: 'What life events should prompt a financial review?',
    a: 'Any major milestone is worth a conversation: getting married or divorced, having a child, buying a home, starting or selling a business, changing jobs, receiving an inheritance, or approaching retirement. Even positive life changes can create gaps in your protection strategy — which is why Cheryl stays in touch throughout your journey.',
  },
  {
    q: 'What is the difference between a Registered Representative and an insurance agent?',
    a: 'Cheryl serves clients in both capacities. As a Registered Representative with NYLIFE Securities LLC, she can discuss securities-related products. As a licensed insurance agent with New York Life, she helps clients explore life insurance and related protection strategies. This allows her to have comprehensive conversations about your full financial picture.',
  },
  {
    q: 'How do I get started?',
    a: 'Simply reach out by phone, email, or through the contact form on this page. Cheryl will schedule a no-obligation initial conversation at a time that works for you. There\'s no minimum to get started — just a willingness to have an honest conversation about your goals.',
  },
];

function FAQItem({ q, a, isOpen, onToggle, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px 0px' });

  return (
    <motion.div
      ref={ref}
      className={`${styles.item} ${isOpen ? styles.open : ''}`}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <button className={styles.question} onClick={onToggle} aria-expanded={isOpen}>
        <span className={styles.questionText}>{q}</span>
        <motion.span
          className={styles.chevron}
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <ChevronDown size={20} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className={styles.answer}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className={styles.answerText}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.inner}>
        <div ref={ref} className={styles.header}>
          <motion.p
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Common Questions
          </motion.p>

          <motion.h2
            className={styles.heading}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Frequently Asked Questions
          </motion.h2>

          <motion.p
            className={styles.subheading}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Have a question not listed here? Cheryl is always happy to chat —
            reach out anytime.
          </motion.p>
        </div>

        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
              delay={i * 0.06 + 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
