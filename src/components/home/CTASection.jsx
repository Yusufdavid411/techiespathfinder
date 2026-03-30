import React from 'react';

const CTASection = ({ title, description, buttonText, buttonLink }) => (
  <section className="home-cta">
    <h2>{title}</h2>
    <p>{description}</p>
    <a href={buttonLink} className="button secondary">{buttonText}</a>
  </section>
);

CTASection.defaultProps = {
  title: 'Ready to begin your tech journey?',
  description: 'Let Techies Pathfinder recommend the right path for you.',
  buttonText: 'Create free account',
  buttonLink: '/signup',
};

export default CTASection;
