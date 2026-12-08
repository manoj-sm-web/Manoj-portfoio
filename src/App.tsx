import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LuxuryCursor } from './components/LuxuryCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectSpotlight } from './components/ProjectSpotlight';
import { SignatureProjects } from './components/SignatureProjects';
import { CreativePhilosophy } from './components/CreativePhilosophy';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { SelectedExperience } from './components/SelectedExperience';
import { InteractiveLab } from './components/InteractiveLab';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { ContactExperience } from './components/ContactExperience';
import { DemoPreviewModal } from './components/DemoPreviewModal';
import { StudioCompanion } from './components/StudioCompanion';
import type { ProjectCaseStudy } from './data/portfolioData';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBF9F5] text-[#121211]">
        <LuxuryCursor />
        <Navbar />
        <main>
          <Hero />
          <ProjectSpotlight onSelectProject={setSelectedProject} />
          <SignatureProjects onSelectProject={setSelectedProject} />
          <CreativePhilosophy />
          <CapabilitiesSection />
          <SelectedExperience />
          <InteractiveLab />
          <PricingSection />
          <FaqSection />
        </main>
        <ContactExperience />
        <DemoPreviewModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <StudioCompanion activeProject={selectedProject} />
      </div>
    </MotionConfig>
  );
}

export default App;
