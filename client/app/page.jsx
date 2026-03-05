import HeroSection from './home/HeroSection';
import WhatIDo from './home/WhatIDo';
import FeaturedProjects from './home/FeaturedProjects';
import HowIThink from './home/HowIThink';
import FinalCTA from './home/FinalCTA';

function SectionDivider() {
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '20px 0' }}>
      <div style={{
        width: '80px',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(148,163,184,0.4), transparent)',
      }} />
    </div>
  );
}

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: '#edecea' }}>
      <HeroSection />
      <SectionDivider />
      <WhatIDo />
      <SectionDivider />
      <FeaturedProjects />
      <SectionDivider />
      <HowIThink />
      <SectionDivider />
      <FinalCTA />
    </div>
  );
}
