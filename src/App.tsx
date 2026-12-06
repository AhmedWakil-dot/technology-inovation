/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/layout/Navbar';
import { FooterWithAppendices } from './components/layout/FooterWithAppendices';
import { HeroSection } from './components/sections/HeroSection';
import { ProblemSection } from './components/sections/ProblemSection';
import { TechnologySection } from './components/sections/TechnologySection';
import { JourneySection } from './components/sections/JourneySection';
import { MaturitySection } from './components/sections/MaturitySection';
import { EvaluationSection } from './components/sections/EvaluationSection';
import { ConclusionSection } from './components/sections/ConclusionSection';
import { DemoRequestSection } from './components/sections/DemoRequestSection';

/**
 * CareBridge – Remote Patient Monitoring for NHS Virtual Wards
 * Single-page Level 6 Technology Innovation website covering the 8 required sections:
 * 1. Introduction  2. Technology  3. How It Works  4. Digital Maturity Model
 * 5. Impact and Evaluation  6. Conclusion  7. References  8. Generative AI Statement
 */
export default function App() {
  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1F3A]">
      <Navbar />

      <main className="flex-1">
        <HeroSection onPrintReport={handlePrintReport} />
        <ProblemSection />
        <TechnologySection />
        <JourneySection />
        <MaturitySection />
        <EvaluationSection />
        <ConclusionSection />
        <DemoRequestSection />
      </main>

      <FooterWithAppendices onPrintReport={handlePrintReport} />
    </div>
  );
}
