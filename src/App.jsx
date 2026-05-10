import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import {
  about,
  advantages,
  brand,
  highlights,
  impactCompanies,
  mission,
  navLinks,
  operations,
  partnerships,
  services,
  stats,
  teamMembers,
  vision,
} from "./data/siteData";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeader({ label, title, text }) {
  return (
    <motion.div
      className="section-header"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      variants={fadeUp}
    >
      <span>{label}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  );
}

function SocialLinks({ socials }) {
  const entries = Object.entries(socials || {}).map(([label, url]) => ({
    label,
    url,
  }));

  return (
    <div className="social-links">
      {entries.map((item) => (
        <a key={item.label} href={item.url}>
          {item.label}
        </a>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <main>
      <header className="site-header">
        <nav className="navbar">
          <a href="#home" className="brand-logo">
            <img src={brand.logo} alt="Techies PathFinder logo" />
          </a>

          <div className="nav-links">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <a href="#contact" className="nav-button">
            Partner With Us
          </a>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-bg hero-bg-one" />
        <div className="hero-bg hero-bg-two" />

        <div className="hero-inner">
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
            variants={fadeUp}
          >
            <img src={brand.logo} alt="Techies PathFinder" className="hero-logo" />

            <p className="hero-badge">{brand.tagline}</p>

            <h1>Helping students find clarity, confidence, and direction in tech.</h1>

            <p className="hero-text">{brand.description}</p>

            <div className="hero-actions">
              <a href="#programs" className="primary-btn">
                Explore Our Programs <ArrowRight size={18} />
              </a>
              <a href="#contact" className="secondary-btn">
                Partner With Us
              </a>
            </div>

            <div className="hero-highlights">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title}>
                    <Icon size={18} />
                    <span>{item.title}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="hero-card"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="hero-card-top">
              <p>Mission Focus</p>
              <h3>Tech awareness, AI education, and practical guidance for young minds.</h3>
            </div>

            <div className="stats-grid">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="section">
        <SectionHeader
          label="About Us"
          title={about.title}
          text={about.text}
        />

        <div className="mission-vision-grid">
          <motion.div
            className="info-card dark-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            variants={fadeUp}
          >
            <span>Our Vision</span>
            <p>{vision}</p>
          </motion.div>

          <motion.div
            className="info-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            variants={fadeUp}
          >
            <span>Our Mission</span>
            <p>{mission}</p>
          </motion.div>
        </div>
      </section>

      <section id="programs" className="section soft-section">
        <SectionHeader
          label="Programs & Services"
          title="What we do at Techies PathFinder"
          text="Our main focus is helping students and young people find their path in tech. Our digital growth services support organizations while helping fund our youth programs."
        />

        <div className="card-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.title}
                className="service-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                variants={fadeUp}
              >
                <div className="icon-box">
                  <Icon size={24} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="section">
        <SectionHeader
          label="How We Operate"
          title="Structured, practical, and community-focused"
          text="We reach students through schools, communities, online platforms, and partnerships."
        />

        <div className="operation-grid">
          {operations.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="operation-card"
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                variants={fadeUp}
              >
                <Icon size={24} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="split-section">
        <motion.div
          className="split-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          variants={fadeUp}
        >
          <span>Why Choose Us</span>
          <h2>Built for beginners. Designed for long-term impact.</h2>
          <ul>
            {advantages.map((item) => (
              <li key={item}>
                <CheckCircle2 size={19} />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="split-card gold-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          variants={fadeUp}
        >
          <span>Partnership Opportunities</span>
          <h2>Let’s empower more young people together.</h2>
          <ul>
            {partnerships.map((item) => (
              <li key={item}>
                <CheckCircle2 size={19} />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      <section className="section flyer-section">
        <SectionHeader
          label="Company Profile"
          title="Our company profile at a glance"
          text="A quick visual summary of who we are, what we do, and how we support students, youth, and organizations."
        />

        <motion.div
          className="flyer-card"
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img src={brand.flyer} alt="Techies PathFinder company flyer" />
        </motion.div>
      </section>

      <section id="impact" className="section soft-section">
        <SectionHeader
          label="Impact"
          title="Organizations we have helped grow online"
          text="This section is data-driven, so more brands can be added easily as Techies PathFinder grows."
        />

        <div className="impact-grid">
          {impactCompanies.map((company, index) => (
            <motion.article
              className="impact-card"
              key={company.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              variants={fadeUp}
            >
              <img src={company.image} alt={company.name} />
              <div>
                <span>{company.category}</span>
                <h3>{company.name}</h3>
                <p>{company.description}</p>
                <a href={company.link}>View Project</a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="team" className="section">
        <SectionHeader
          label="Team"
          title="Meet the people behind the mission"
          text="Team members can be added easily from the data file."
        />

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <motion.article
              className="team-card"
              key={`${member.name}-${index}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              variants={fadeUp}
            >
              <img src={member.image} alt={member.name} />
              <div>
                <h3>{member.name}</h3>
                <h4>{member.role}</h4>
                <p>{member.bio}</p>
                <SocialLinks socials={member.socials} />
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section">
        <motion.div
          className="contact-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          variants={fadeUp}
        >
          <span>Contact</span>
          <h2>Ready to support, partner, or start a program with us?</h2>
          <p>
            Reach out to Techies PathFinder for school outreach, youth tech training,
            sponsorship, partnerships, or digital growth support.
          </p>
        </motion.div>

        <motion.div
          className="contact-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          variants={fadeUp}
        >
          <a href={`tel:${brand.phone}`}>
            <Phone size={20} />
            {brand.phone}
          </a>

          <a href={`mailto:${brand.email}`}>
            <Mail size={20} />
            {brand.email}
          </a>

          <span>
            <Send size={20} />
            {brand.socialHandle}
          </span>

          <span>
            <MapPin size={20} />
            {brand.website}
          </span>
        </motion.div>
      </section>

      <footer>
        <img src={brand.logo} alt="Techies PathFinder logo" />
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <p>{brand.tagline}</p>
      </footer>
    </main>
  );
}