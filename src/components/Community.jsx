import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Mic, Users, Star } from 'lucide-react';
import styles from './Community.module.css';

const involvements = [
  {
    icon: Users,
    title: 'Community Organizations',
    desc: 'Active participant in local community groups, neighborhood associations, and civic organizations dedicated to strengthening families.',
  },
  {
    icon: Mic,
    title: 'Speaking Engagements',
    desc: 'Sharing financial education at community events, workshops, and seminars to help more people feel confident about their financial futures.',
  },
  {
    icon: Star,
    title: 'Volunteer Activities',
    desc: 'Giving back through volunteer initiatives that serve families, youth, and community members in meaningful ways.',
  },
  {
    icon: MapPin,
    title: 'Local Roots',
    desc: 'Deeply invested in the community she calls home — because the people Cheryl serves are her neighbors, her friends, and her family.',
  },
];

function InvolvementCard({ icon: Icon, title, desc, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px 0px' });

  return (
    <motion.div
      ref={ref}
      className={styles.card}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className={styles.cardIcon}>
        <Icon size={22} />
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{desc}</p>
    </motion.div>
  );
}

export default function Community() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });

  return (
    <section id="community" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.layout}>
          <div className={styles.textCol} ref={ref}>
            <motion.p
              className={styles.eyebrow}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              Community Involvement
            </motion.p>

            <motion.h2
              className={styles.heading}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              More Than a
              <br />
              <em>Financial Advisor</em>
            </motion.h2>

            <div className={styles.divider} />

            <motion.p
              className={styles.body}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Cheryl's commitment to her clients extends beyond the office. She is
              deeply rooted in the communities she serves — participating in
              organizations, volunteering her time, and sharing financial education
              to help more families feel empowered.
            </motion.p>

            <motion.p
              className={styles.body}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              She believes that strong communities are built one family at a time — and
              that financial education is one of the most powerful gifts you can share
              with the people around you.
            </motion.p>

            <motion.div
              className={styles.imageWrap}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <div className={styles.imagePlaceholder}>
                <MapPin size={32} color="#003DA5" />
                <p>Community Photo</p>
              </div>
            </motion.div>
          </div>

          <div className={styles.gridCol}>
            {involvements.map((item, i) => (
              <InvolvementCard key={item.title} {...item} delay={i * 0.1 + 0.2} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
