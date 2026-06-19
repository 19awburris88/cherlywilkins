import { Phone, Mail, MapPin } from 'lucide-react';

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
import styles from './Footer.module.css';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'Resources', href: '#resources' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const regulatory = [
  { label: 'FINRA', href: 'https://www.finra.org' },
  { label: 'SIPC', href: 'https://www.sipc.org' },
  { label: 'New York Life', href: 'https://www.newyorklife.com' },
];

const socials = [
  {
    Icon: FacebookIcon,
    label: 'Facebook',
    href: 'https://www.facebook.com/CherylLWilkinsNYL/',
  },
  {
    Icon: LinkedInIcon,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/cherylwilkins/',
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo} aria-label="Cheryl Wilkins — Home">
              Cheryl Wilkins
            </a>
            <p className={styles.tagline}>
              Registered Representative &amp; Insurance Professional
              <br />
              New York Life — Indianapolis, IN
            </p>

            <div className={styles.contact}>
              <a href="tel:+13175808250" className={styles.contactItem}>
                <Phone size={14} />
                (317) 580-8250
              </a>
              <a href="mailto:cwilkins@ft.newyorklife.com" className={styles.contactItem}>
                <Mail size={14} />
                cwilkins@ft.newyorklife.com
              </a>
              <a
                href="https://maps.google.com/?q=500+E+96th+Street+Suite+400+Indianapolis+IN+46240"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactItem}
              >
                <MapPin size={14} />
                500 E. 96th St., Suite 400, Indianapolis, IN 46240
              </a>
            </div>

            <div className={styles.socials}>
              {socials.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                  aria-label={`Cheryl Wilkins on ${label}`}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <nav className={styles.nav} aria-label="Footer navigation">
            <p className={styles.navLabel}>Navigation</p>
            <div className={styles.navLinks}>
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className={styles.navLink}>
                  {l.label}
                </a>
              ))}
            </div>
          </nav>

          <div className={styles.regulatory}>
            <p className={styles.navLabel}>Regulatory</p>
            <div className={styles.regLinks}>
              {regulatory.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.regLink}
                >
                  {label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.disclosure}>
          <p>
            I offer a variety of products that can help you meet a number of insurance and
            financial needs, including, but not limited to college funding, retirement,
            managing costs for extended periods of care and lifetime income strategies.
            Please contact me to help you fully analyze your needs and recommend appropriate
            solutions.
          </p>
          <p>
            I am an Agent licensed to sell insurance through New York Life Insurance Company
            and may be licensed with various other independent unaffiliated insurance
            companies. Additionally, I am a Registered Representative of and offer securities
            products &amp; services through NYLIFE Securities LLC, (Member{' '}
            <a href="https://www.finra.org" target="_blank" rel="noopener noreferrer" className={styles.disclosureLink}>FINRA</a>/
            <a href="https://www.sipc.org" target="_blank" rel="noopener noreferrer" className={styles.disclosureLink}>SIPC</a>
            ), A Licensed Insurance Agency and a New York Life Company.
          </p>
          <p>
            Neither New York Life Insurance Company, nor its agents, provide tax, legal,
            or accounting advice. Please consult your own tax, legal, or accounting
            professionals before making any decisions.
          </p>
          <p>
            I am not licensed in all jurisdictions. Any testimonial on this site is based
            on an individual's experience and may not be representative of the experience
            of other customers. These testimonials are no guarantee of future performance
            or success.
          </p>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Cheryl Wilkins. All Rights Reserved.
          </p>
          <p className={styles.bottomNote}>
            This site is for informational purposes only and does not constitute
            financial, legal, or tax advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
