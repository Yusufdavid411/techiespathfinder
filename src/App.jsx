import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { brand, navLinks, services, teamMembers } from "./data/siteData";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function SectionTitle({ eyebrow, title, text }) {
  return (
    <motion.div
      className="section-title"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      variants={fadeUp}
    >
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      {text && <span>{text}</span>}
    </motion.div>
  );
}

function SocialLinks({ socials }) {
  const entries = Array.isArray(socials)
    ? socials
    : Object.entries(socials || {}).map(([label, url]) => ({ label, url }));

  return (
    <div className="socials">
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
      <header>
        <nav className="navbar">
          <a href="#home" className="logo">
            <div className="logo-icon">
              <Code2 size={22} />
            </div>
            <div>
              <strong>{brand.name}</strong>
              <small>Digital Solutions</small>
            </div>
          </a>

          <div className="nav-links">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <a href="#contact" className="nav-btn">
            Start a Project
          </a>
        </nav>
      </header>

      <section id="home" className="hero">
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7 }}
          variants={fadeUp}
        >
          <p className="badge">Professional. Simple. Scalable.</p>
          <h1>Building smart digital paths for modern brands.</h1>
          <p className="hero-text">{brand.description}</p>

          <div className="hero-actions">
            <a href="#services" className="primary-btn">
              Explore Services <ArrowRight size={18} />
            </a>
            <a href="#team" className="secondary-btn">
              Meet the Team
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-card"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <p>{brand.name}</p>
          <h3>Your simple technology partner.</h3>
          <span>
            From websites to digital setup, we keep the process clear,
            organized, and easy to maintain.
          </span>
        </motion.div>
      </section>

      <section id="services" className="section">
        <SectionTitle
          eyebrow="Services"
          title="What Techy Pathfinder can do"
          text="A focused list of services that shows visitors exactly how we can help."
        />

        <div className="grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                className="service-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                variants={fadeUp}
              >
                <div className="card-icon">
                  <Icon size={24} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section id="about" className="section about">
        <SectionTitle
          eyebrow="About Us"
          title="A simple team with a strong digital mission."
          text="Techy Pathfinder focuses on clean, organized, and useful digital solutions for businesses, creators, and organizations."
        />
      </section>

      <section id="team" className="section">
        <SectionTitle
          eyebrow="Team"
          title="Meet the people behind the work"
          text="Team details are stored in one data file, so adding names, roles, pictures, and social links is simple."
        />

        <div className="grid team-grid">
          {teamMembers.map((member, index) => (
            <motion.article
              key={`${member.name}-${index}`}
              className="team-card"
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

      <section id="contact" className="contact">
        <div>
          <p className="contact-label">Contact</p>
          <h2>Ready to build something simple and powerful?</h2>
          <p>
            Reach out to Techy Pathfinder and let’s create a clean digital
            solution for your brand, team, or business.
          </p>
        </div>

        <div className="contact-card">
          <a href={`mailto:${brand.email}`}>
            <Mail /> {brand.email}
          </a>
          <a href={`tel:${brand.phone}`}>
            <Phone /> {brand.phone}
          </a>
          <span>
            <MapPin /> {brand.location}
          </span>

          <SocialLinks socials={brand.socials} />
        </div>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <p>Built simple. Structured for growth.</p>
      </footer>
    </main>
  );
}