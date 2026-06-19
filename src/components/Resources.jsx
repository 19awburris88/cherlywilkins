import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import styles from './Resources.module.css';

const articles = [
  {
    source: 'AARP',
    category: 'Caregiving & Family',
    title: 'Valuing the Invaluable: The Hidden Cost of Family Caregiving',
    excerpt:
      'A landmark new report reveals the staggering financial and emotional toll caregiving places on American families — and what that means for your long-term financial plan.',
    href: 'https://www.aarp.org/caregiving/financial-legal/valuing-the-invaluable-report-2026/',
    accent: '#16a34a',
    bg: '#f0fdf4',
  },
  {
    source: 'Kiplinger',
    category: 'Retirement Planning',
    title: 'Wishes for My Dad: What a Truly Happy Retirement Looks Like',
    excerpt:
      'Beyond the numbers, retirement is about crafting a life with purpose, connection, and joy. This personal story offers perspective on what really matters when planning for the future.',
    href: 'https://www.kiplinger.com/retirement/happy-retirement/wishes-for-my-dad-to-have-a-fun-and-happy-retirement',
    accent: '#003DA5',
    bg: '#EAF2FF',
  },
  {
    source: 'USA Today',
    category: 'Long-Term Care',
    title: "America's Home Care Crisis: Middle-Class Families Are Feeling It Most",
    excerpt:
      'A new AARP report shines light on the growing unaffordability of home care — and why exploring your long-term care options early has never been more important.',
    href: 'https://www.usatoday.com/story/money/2026/03/12/aarp-us-costs-middle-class-home-care-crisis/89085293007/',
    accent: '#ea580c',
    bg: '#fff7ed',
  },
  {
    source: 'CNBC',
    category: 'Economy & Markets',
    title: 'NY Fed President Warns War Could Slow Growth and Worsen Inflation',
    excerpt:
      'Economic uncertainty is a reminder of why a resilient, long-term financial strategy matters more than ever. How does your plan hold up when markets shift?',
    href: 'https://www.cnbc.com/2026/04/16/new-york-fed-president-williams-worries-war-will-slow-growth-aggravate-inflation.html',
    accent: '#7c3aed',
    bg: '#fdf4ff',
  },
  {
    source: 'Yahoo Finance',
    category: 'Legacy & Estate',
    title: "When Estate Plans Divide Families: What You Need to Know",
    excerpt:
      "A husband's decision to disinherit his children sparks a conversation every family should be having — before it's too late. Legacy planning is about more than wealth.",
    href: 'https://finance.yahoo.com/markets/options/articles/husband-disinheriting-kids-leaving-everything-093000066.html',
    accent: '#0891b2',
    bg: '#ecfeff',
  },
  {
    source: 'Kiplinger',
    category: 'Personal Finance',
    title: 'How to Quickly Build an Emergency Fund',
    excerpt:
      'Financial security starts with a safety net. Here\'s a practical, step-by-step approach to building an emergency fund — no matter where you\'re starting from.',
    href: 'https://www.kiplinger.com/personal-finance/how-to-quickly-build-an-emergency-fund',
    accent: '#003DA5',
    bg: '#EAF2FF',
  },
  {
    source: 'NerdWallet',
    category: 'Financial Wellness',
    title: 'Money as a Dealbreaker: How Financial Values Shape Modern Relationships',
    excerpt:
      'New research shows financial compatibility is more important than ever. Whether you\'re single or partnered, getting your financial house in order is one of the most loving things you can do.',
    href: 'https://www.nerdwallet.com/finance/studies/2026-dating-dealbreakers',
    accent: '#ca8a04',
    bg: '#fefce8',
  },
];

const VISIBLE = 3;

function ArticleCard({ source, category, title, excerpt, href, accent, bg, index }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      <div className={styles.cardTop} style={{ background: bg }}>
        <div className={styles.sourceBadge} style={{ color: accent, borderColor: `${accent}30`, background: `${accent}10` }}>
          {source}
        </div>
        <p className={styles.category}>{category}</p>
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardExcerpt}>{excerpt}</p>
        <span className={styles.readMore} style={{ color: accent }}>
          Read Article <ExternalLink size={13} />
        </span>
      </div>
    </motion.a>
  );
}

export default function Resources() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });

  const totalPages = Math.ceil(articles.length / VISIBLE);
  const startIdx = page * VISIBLE;
  const visible = articles.slice(startIdx, startIdx + VISIBLE);

  const go = (dir) => {
    setDirection(dir);
    setPage((p) => (p + dir + totalPages) % totalPages);
  };

  const variants = {
    enter: (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
    exit: (d) => ({ opacity: 0, x: d > 0 ? -60 : 60, transition: { duration: 0.3 } }),
  };

  return (
    <section id="resources" className={styles.section}>
      <div className={styles.inner}>
        <div ref={ref} className={styles.header}>
          <motion.p
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <BookOpen size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
            Financial Insights
          </motion.p>

          <motion.h2
            className={styles.heading}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Resources Worth <em>Reading</em>
          </motion.h2>

          <motion.p
            className={styles.subheading}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Cheryl regularly shares articles and insights to help clients stay
            informed. Knowledge is one of the most powerful financial tools you have.
          </motion.p>
        </div>

        <div className={styles.sliderWrap}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={page}
              className={styles.grid}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {visible.map((article, i) => (
                <ArticleCard key={article.href} {...article} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className={styles.controls}>
          <button
            className={styles.arrow}
            onClick={() => go(-1)}
            aria-label="Previous articles"
            disabled={page === 0}
          >
            <ChevronLeft size={20} />
          </button>

          <div className={styles.dots}>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === page ? styles.dotActive : ''}`}
                onClick={() => { setDirection(i > page ? 1 : -1); setPage(i); }}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>

          <button
            className={styles.arrow}
            onClick={() => go(1)}
            aria-label="Next articles"
            disabled={page === totalPages - 1}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <motion.p
          className={styles.followNote}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Follow Cheryl on{' '}
          <a href="https://www.facebook.com/CherylLWilkinsNYL/" target="_blank" rel="noopener noreferrer">
            Facebook
          </a>{' '}
          for more articles, insights, and financial education.
        </motion.p>
      </div>
    </section>
  );
}
