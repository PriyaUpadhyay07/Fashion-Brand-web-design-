
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsSection } from './components/StatsSection';
import { ProductShowcase } from './components/ProductShowcase';
import { BrandStory } from './components/BrandStory';
import { LookBreakdown } from './components/LookBreakdown';
import { CampaignBanner } from './components/CampaignBanner';
import { MaterialStudy } from './components/MaterialStudy';
import { CreativeEditorial } from './components/CreativeEditorial';
import { MusesSection } from './components/MusesSection';
import { ProcessSection } from './components/ProcessSection';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Navbar />
      <main className="space-y-0">
        <Hero /> {/* Section 1 */}
        <StatsSection /> {/* Section 2 */}
        <ProductShowcase /> {/* Section 3 */}
        <BrandStory /> {/* Section 4 */}
        <LookBreakdown /> {/* New Section: Steal the Look */}
        <CampaignBanner /> {/* New Section: High Impact Typography */}
        <MaterialStudy /> {/* Section 6 */}
        <CreativeEditorial /> {/* New Section: Dynamic Typography/Coffee style */}
        <MusesSection /> {/* Section 7 */}
        <ProcessSection /> {/* Section 8 */}
      </main>
      <Footer /> {/* Section 9 */}
    </div>
  );
};

export default App;
