import React from 'react';
import HeroSection from '../components/home/HeroSection';
import TechCategoriesSection from '../components/home/TechCategoriesSection';
import HowItWorksSection from '../components/home/HowItWorksSection';
import CTASection from '../components/home/CTASection';

const Home = () => (
  <section className="home-page">
    <HeroSection />

    <section className="home-intro">
      <h2>Why Techies Pathfinder?</h2>
      <p>We help learners discover technology roles that fit their profile through guided assessments and clear roadmaps.</p>
    </section>

    <TechCategoriesSection />
    <HowItWorksSection />
    <CTASection />
  </section>
);

export default Home;
