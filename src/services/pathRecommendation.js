import { techPaths } from '../data/techPaths';

const interestMap = {
  design: 'uiux',
  creativity: 'uiux',
  coding: 'frontend',
  websites: 'frontend',
  data: 'data',
  numbers: 'data',
  security: 'security',
  systems: 'security',
  business: 'product',
  products: 'product',
  automation: 'ai',
  intelligence: 'ai',
  ai: 'ai',
};

export const recommendTechPath = ({ interests = [], experience = '', availability = '', goal = '' } = {}) => {
  const pathCounter = {};

  const checkInterest = (interest) => {
    const key = interestMap[interest.toLowerCase()];
    if (!key) return;
    pathCounter[key] = (pathCounter[key] || 0) + 1;
  };

  interests.forEach(checkInterest);

  if (goal) {
    const goalKey = goal.toLowerCase();
    if (goalKey.includes('job')) pathCounter.product = (pathCounter.product || 0) + 1;
    if (goalKey.includes('freelance')) pathCounter.frontend = (pathCounter.frontend || 0) + 1;
    if (goalKey.includes('startup')) pathCounter.product = (pathCounter.product || 0) + 1;
    if (goalKey.includes('explore')) pathCounter.data = (pathCounter.data || 0) + 1;
    if (goalKey.includes('improve')) pathCounter.frontend = (pathCounter.frontend || 0) + 1;
  }

  if (experience === 'advanced') {
    pathCounter.ai = (pathCounter.ai || 0) + 1;
  }

  if (availability === '20+ hours') {
    pathCounter.backend = (pathCounter.backend || 0) + 1;
  }

  const preferred = Object.entries(pathCounter).sort((a, b) => b[1] - a[1]);

  if (preferred.length === 0) {
    return techPaths.find((path) => path.id === 'frontend');
  }

  const [recommendedPathId] = preferred[0];
  const recommended = techPaths.find((path) => path.id === recommendedPathId);

  return recommended || techPaths.find((path) => path.id === 'frontend');
};
