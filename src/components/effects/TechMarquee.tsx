import React from 'react';
import './TechMarquee.css';

// Every name here already appears on the site: the skills cards and the
// project tags. Nothing invented for the strip.
const TECH = [
  'React',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'Node.js',
  'PHP',
  'SQL / NoSQL',
  'MongoDB',
  'Python',
  'Vite',
  'Framer Motion',
  'Figma',
  'Adobe XD',
  'HTML5',
  'CSS3',
  'UI / UX',
];

const Group: React.FC<{ hidden?: boolean }> = ({ hidden }) => (
  <div className="marquee__group" aria-hidden={hidden || undefined}>
    {TECH.map((item) => (
      <span key={item} className="marquee__item">
        {item}
        <span className="marquee__dot" aria-hidden="true" />
      </span>
    ))}
  </div>
);

/**
 * Slow tech strip between the hero and the skills section.
 * Pure CSS, pauses on hover/focus, holds still for reduced-motion users.
 * `dir="ltr"` keeps the Latin names reading left-to-right inside the RTL page.
 */
export const TechMarquee: React.FC = () => (
  <div className="marquee border-y border-gray-200/80 bg-white dark:border-gray-800 dark:bg-gray-900" dir="ltr">
    <div className="marquee__track">
      <Group />
      <Group hidden />
    </div>
  </div>
);

export default TechMarquee;
