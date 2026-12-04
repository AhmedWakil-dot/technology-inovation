/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/layout/Navbar';
import { FooterWithAppendices } from './components/layout/FooterWithAppendices';
import { HeroSection } from './components/sections/HeroSection';
import { ProblemSection } from './components/sections/ProblemSection';
import { UsersSection } from './components/sections/UsersSection';
import { TechnologySection } from './components/sections/TechnologySection';
import { JourneySection } from './components/sections/JourneySection';
import { MaturitySection } from './components/sections/MaturitySection';
import { EvaluationSection } from './components/sections/EvaluationSection';
import { ImplementationSection } from './components/sections/ImplementationSection';
import { ConclusionSection } from './components/sections/ConclusionSection';
import { DemoRequestSection } from './components/sections/DemoRequestSection';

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
        <UsersSection />
        <TechnologySection />
        <JourneySection />
        <MaturitySection />
        <EvaluationSection />
        <ImplementationSection />
        <ConclusionSection />
        <DemoRequestSection />
      </main>

      <FooterWithAppendices onPrintReport={handlePrintReport} />
    </div>
  );
}
