import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  HeartPulse,
  Thermometer,
  Wind,
  Smartphone,
  Printer,
} from 'lucide-react';
import { HERO_MOCK_PATIENTS, SITE_CONFIG } from '../../data/siteConfig';

interface HeroSectionProps {
  onPrintReport: () => void;
}

/**
 * Section 1: Home / Hero
 * Combines health-tech startup hero framing with an interactive SVG/CSS CareBridge product mockup.
 */
export function HeroSection({ onPrintReport }: HeroSectionProps) {
  const [selectedCaseId, setSelectedCaseId] = useState(HERO_MOCK_PATIENTS[0].id);

  const activeCase =
    HERO_MOCK_PATIENTS.find((c) => c.id === selectedCaseId) ?? HERO_MOCK_PATIENTS[0];

  const isAlert = activeCase.triageStatus === 'Review Required';

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9]/70 border-b border-[#E2E8F0] pt-12 pb-16 lg:pt-16 lg:pb-20"
    >
      {/* Subtle geometric background SVG accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(13, 148, 136, 0.08), transparent 45%), radial-gradient(circle at 10% 80%, rgba(11, 31, 58, 0.05), transparent 40%)',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-6">
        {/* Top Metadata Line (Unboxed, Zero-Pill) */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#0F766E]">
            {SITE_CONFIG.moduleTag}
          </p>
          <button
            type="button"
            onClick={onPrintReport}
            className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0B1F3A] underline-offset-4 hover:underline cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Print / Save Academic PDF</span>
          </button>
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Headline, Subheading, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-[#0B1F3A] leading-[1.1] [text-wrap:balance] mb-5">
              {SITE_CONFIG.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl mb-8">
              {SITE_CONFIG.heroSubheading}
            </p>

            {/* Two Primary/Secondary CTAs */}
            <div className="no-print flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href="#technology"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#0D9488] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span>Explore the solution</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#problem"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1F3A] bg-white border border-[#CBD5E1] hover:bg-[#F1F5F9] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span>View the research</span>
              </a>
            </div>

            {/* Quiet Academic Navigation Links */}
            <div className="no-print pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#475569]">
              <span className="font-semibold uppercase tracking-wider text-[#0B1F3A]">
                Report Index:
              </span>
              <a href="#problem" className="hover:text-[#0F766E] hover:underline">
                02. Business Case
              </a>
              <a href="#users" className="hover:text-[#0F766E] hover:underline">
                03. Users
              </a>
              <a href="#technology" className="hover:text-[#0F766E] hover:underline">
                04. Tech &amp; Diff
              </a>
              <a href="#journey" className="hover:text-[#0F766E] hover:underline">
                05. Explainer
              </a>
              <a href="#maturity" className="hover:text-[#0F766E] hover:underline">
                06. Maturity Slider
              </a>
              <a href="#evaluation" className="hover:text-[#0F766E] hover:underline">
                07. Risks &amp; Ethics
              </a>
              <a href="#implementation" className="hover:text-[#0F766E] hover:underline">
                08. Roadmap &amp; KPIs
              </a>
              <a href="#references" className="hover:text-[#0F766E] hover:underline">
                Sources
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive CSS/SVG CareBridge Clinician & Patient Product Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6 flex flex-col justify-between bg-white border border-[#CBD5E1] rounded-lg overflow-hidden"
          >
            {/* Mockup Window Chrome */}
            <div className="bg-[#0B1F3A] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-wide">
                  CareBridge Clinician Triage View
                </p>
                <p className="text-[11px] text-slate-300 font-mono">
                  Illustrative Prototype UI · Synthetic Sample Telemetry
                </p>
              </div>

              {/* Interactive Patient Cohort Switcher */}
              <div
                role="tablist"
                aria-label="Switch illustrative patient view"
                className="no-print flex items-center gap-1 bg-[#16335B] p-1 rounded-md"
              >
                {HERO_MOCK_PATIENTS.map((patientCase) => {
                  const active = patientCase.id === activeCase.id;
                  return (
                    <button
                      key={patientCase.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCaseId(patientCase.id)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-[#0B1F3A]'
                          : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      {patientCase.triageStatus === 'Stable' ? 'Stable Case' : 'Flagged Case'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mockup Interior Content */}
            <div className="p-5 space-y-5 flex-1 flex flex-col justify-between">
              {/* Patient Header + Semantic Triage Label */}
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
                <div>
                  <p className="text-xs font-mono text-[#475569]">{activeCase.wardName}</p>
                  <h2 className="text-base font-bold text-[#0B1F3A] mt-0.5">
                    {activeCase.cohortType}
                  </h2>
                </div>

                <div
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-sm border ${
                    isAlert
                      ? 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/50'
                      : 'bg-[#F0FDFA] text-[#0F766E] border-[#0D9488]/40'
                  }`}
                >
                  {isAlert ? (
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{activeCase.riskLevel}</span>
                </div>
              </div>

              {/* 4 Wearable Vital Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md">
                  <div className="flex items-center justify-between text-[11px] text-[#475569] mb-1">
                    <span>Heart Rate</span>
                    <HeartPulse className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-lg font-semibold text-[#0B1F3A] tabular-nums">
                    {activeCase.heartRate}
                  </p>
                </div>

                <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md">
                  <div className="flex items-center justify-between text-[11px] text-[#475569] mb-1">
                    <span>SpO₂</span>
                    <Activity className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                  </div>
                  <p
                    className={`font-mono text-lg font-semibold tabular-nums ${
                      isAlert ? 'text-[#B45309]' : 'text-[#0B1F3A]'
                    }`}
                  >
                    {activeCase.spo2}
                  </p>
                </div>

                <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md">
                  <div className="flex items-center justify-between text-[11px] text-[#475569] mb-1">
                    <span>Resp. Rate</span>
                    <Wind className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                  </div>
                  <p
                    className={`font-mono text-lg font-semibold tabular-nums ${
                      isAlert ? 'text-[#B45309]' : 'text-[#0B1F3A]'
                    }`}
                  >
                    {activeCase.respiratoryRate}
                  </p>
                </div>

                <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md">
                  <div className="flex items-center justify-between text-[11px] text-[#475569] mb-1">
                    <span>Temp</span>
                    <Thermometer className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-lg font-semibold text-[#0B1F3A] tabular-nums">
                    {activeCase.temperature}
                  </p>
                </div>
              </div>

              {/* SVG Physiological Trend Sparkline */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-3.5">
                <div className="flex items-center justify-between text-[11px] text-[#475569] mb-2">
                  <span className="font-medium text-[#0B1F3A]">
                    48-Hour Multi-Parameter Trend (Wearable + App)
                  </span>
                  <span className="font-mono">{activeCase.movementLevel}</span>
                </div>
                <svg
                  viewBox="0 0 420 74"
                  className="w-full h-16 block"
                  role="img"
                  aria-label="Illustrative 48-hour physiological monitoring trend line"
                >
                  <line x1="0" y1="20" x2="420" y2="20" stroke="#E2E8F0" strokeDasharray="3 3" />
                  <line x1="0" y1="50" x2="420" y2="50" stroke="#E2E8F0" strokeDasharray="3 3" />
                  {isAlert ? (
                    <path
                      d="M 8 54 C 70 52, 130 50, 190 46 C 240 42, 290 28, 345 18 L 412 12"
                      fill="none"
                      stroke="#B45309"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  ) : (
                    <path
                      d="M 8 44 C 70 42, 130 46, 190 43 C 250 40, 310 43, 360 41 L 412 40"
                      fill="none"
                      stroke="#0F766E"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  )}
                </svg>
              </div>

              {/* Patient App + AI Triage Summary Footer inside Mockup */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-white border border-[#E2E8F0] rounded-md">
                  <div className="flex items-center gap-1.5 font-semibold text-[#0B1F3A] mb-1">
                    <Smartphone className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    <span>Patient App Check-In</span>
                  </div>
                  <p className="text-[#475569] leading-relaxed">{activeCase.symptomNote}</p>
                </div>

                <div className="p-3 bg-[#F1F5F9] border border-[#CBD5E1] rounded-md">
                  <p className="font-semibold text-[#0B1F3A] mb-1">AI Triage Decision Support</p>
                  <p className="text-[#475569] leading-relaxed">{activeCase.aiAssessment}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 3 Key Impact Points Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {SITE_CONFIG.impactPoints.map((point, idx) => (
            <div
              key={point.label}
              className="bg-white border border-[#E2E8F0] rounded-md p-5"
            >
              <p className="text-xs font-mono text-[#0F766E] mb-1">0{idx + 1}</p>
              <h2 className="text-sm font-bold text-[#0B1F3A] mb-1.5">{point.label}</h2>
              <p className="text-xs leading-relaxed text-[#475569]">{point.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
