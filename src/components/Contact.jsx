import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Mail, Calendar, Send, CheckCircle, MapPin } from 'lucide-react';
import styles from './Contact.module.css';

const contactMethods = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(317) 580-8250',
    href: 'tel:+13175808250',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'cwilkins@ft.newyorklife.com',
    href: 'mailto:cwilkins@ft.newyorklife.com',
  },
  {
    icon: MapPin,
    label: 'Office',
    value: '500 E. 96th Street, Suite 400\nIndianapolis, IN 46240',
    href: 'https://maps.google.com/?q=500+E+96th+Street+Suite+400+Indianapolis+IN+46240',
  },
  {
    icon: Calendar,
    label: 'Schedule Online',
    value: 'Book a time that works for you',
    href: '#',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner} ref={ref}>
        <div className={styles.header}>
          <motion.p
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Get in Touch
          </motion.p>

          <motion.h2
            className={styles.heading}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Contact Cheryl
          </motion.h2>

          <motion.p
            className={styles.subheading}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Ready to start a conversation? Reach out by any of the methods below
            or use the form to send a message. All initial conversations are
            complimentary and without obligation.
          </motion.p>
        </div>

        <div className={styles.layout}>
          <motion.div
            className={styles.infoCol}
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className={styles.methods}>
              {contactMethods.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className={styles.method}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <div className={styles.methodIcon}>
                    <Icon size={20} />
                  </div>
                  <div className={styles.methodText}>
                    <span className={styles.methodLabel}>{label}</span>
                    <span className={styles.methodValue} style={{ whiteSpace: 'pre-line' }}>{value}</span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className={styles.formCol}
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {submitted ? (
              <div className={styles.success}>
                <CheckCircle size={48} color="#16a34a" />
                <h3>Message Sent!</h3>
                <p>
                  Thank you for reaching out. Cheryl will be in touch with you shortly
                  to schedule a conversation at your convenience.
                </p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className={styles.input}
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={styles.input}
                      placeholder="jane@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="phone">Phone Number (optional)</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className={styles.input}
                    placeholder="(XXX) XXX-XXXX"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="message">What's on your mind?</label>
                  <textarea
                    id="message"
                    name="message"
                    className={styles.textarea}
                    placeholder="Tell Cheryl a little about where you are in your financial journey, or ask a question you've been wondering about..."
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className={styles.submit}>
                  <Send size={18} />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
