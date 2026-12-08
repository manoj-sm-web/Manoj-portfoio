import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsStrip } from './components/MetricsStrip';
import { WorkShowcase } from './components/WorkShowcase';
import { DemoPreviewModal } from './components/DemoPreviewModal';
import { ProcessTimeline } from './components/ProcessTimeline';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import type { ProjectCaseStudy } from './data/portfolioData';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111113]">
      <Navbar />
      <main>
        <Hero />
        <MetricsStrip />
        <WorkShowcase onSelectProject={setSelectedProject} />
        <ProcessTimeline />
        <PricingSection />
        <FaqSection />
      </main>
      <Footer />
      <DemoPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
