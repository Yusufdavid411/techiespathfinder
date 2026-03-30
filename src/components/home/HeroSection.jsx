import React from 'react';

const HeroSection = ({ title, subtitle, ctaText, ctaLink }) => (
  <header className="home-hero">
    <h1>{title}</h1>
    <p>{subtitle}</p>
    <a href={ctaLink} className="button primary">{ctaText}</a>
  </header>
);

HeroSection.defaultProps = {
  title: 'Find Your Best Path into Technology',
  subtitle: 'Techies Pathfinder blends your interests, goals and strengths into a custom learning journey.',
  ctaText: 'Get Started',
  ctaLink: '/onboarding',
};

export default HeroSection;
