import { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { JOURNEY_DATA } from '../../data/journeyData';
import { USERS_DATA } from '../../data/usersData';
import { ResearchSummaryBox } from '../layout/ResearchSummaryBox';

/**
 * Section 3: How It Works
 * Animated 7-step left-to-right SVG/CSS user journey + Patient & Clinician Personas.
 */
export function JourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const steps = JOURNEY_DATA.steps;
  const activeStep = steps[activeIndex];

  // Auto-advance the 7-step animated journey unless paused or user prefers reduced motion
  useEffect(() => {
    if (!isPlaying) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsPlaying(false);
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [isPlaying, steps.length]);

  const progressRatio = activeIndex / (steps.length - 1);
  // SVG horizontal node x-coordinates across viewBox width 1050 (left to right)
  const nodeXs = [75, 225, 375, 525, 675, 825, 975];
  const activeLineEnd = nodeXs[activeIndex];

  return (
    <section
      id="how-it-works"
      className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl mb-10"
        >
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F766E] mb-2">
            Section {JOURNEY_DATA.sectionNumber} <span aria-hidden="true">·</span> UX &amp; User
            Journeys
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance] mb-3">
            {JOURNEY_DATA.title}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">{JOURNEY_DATA.subtitle}</p>
        </motion.div>

        <p className="academic-prose max-w-3xl mb-10">{JOURNEY_DATA.intro}</p>

        {/* Animated 7-Step Left-to-Right SVG/CSS User Journey Diagram */}
        <div className="bg-white border border-[#CBD5E1] rounded-lg p-6 lg:p-8 mb-12 print-avoid-break">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-[#E2E8F0]">
            <div>
              <h3 className="text-lg font-bold text-[#0B1F3A]">
                Animated 7-Step User Journey Diagram (Left to Right)
              </h3>
              <p className="text-xs text-[#475569] mt-0.5">
                Watch the signal move from hospital enrolment to GP handover, or select any step to
                inspect details.
              </p>
            </div>

            <div className="no-print flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#16335B] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0F766E]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(0);
                  setIsPlaying(true);
                }}
                aria-label="Restart 7-step animation"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#0B1F3A] bg-[#F8FAFC] border border-[#CBD5E1] hover:bg-[#F1F5F9] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0F766E]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restart</span>
              </button>
            </div>
          </div>

          {/* Inline SVG Horizontal 7-Step Flow (scrollable on tiny phones) */}
          <div className="overflow-x-auto pb-2 mb-6">
            <svg
              viewBox="0 0 1050 156"
              className="w-full min-w-[720px] h-auto block"
              role="img"
              aria-label="Animated seven-step CareBridge user journey flowing left to right from Virtual Ward Enrolment to Step-Down and GP Handover"
            >
              {/* Subtle phase band labels */}
              <text x="150" y="22" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="600">
                ONBOARDING
              </text>
              <text x="450" y="22" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="600">
                HOME MONITORING
              </text>
              <text x="825" y="22" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="600">
                AI TRIAGE &amp; CLINICAL ACTION
              </text>

              {/* Track rail */}
              <line
                x1={nodeXs[0]}
                y1="72"
                x2={nodeXs[6]}
                y2="72"
                stroke="#E2E8F0"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Animated progress rail */}
              <line
                x1={nodeXs[0]}
                y1="72"
                x2={activeLineEnd}
                y2="72"
                stroke="#0D9488"
                strokeWidth="4"
                strokeLinecap="round"
                style={{ transition: 'x2 450ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              />

              {/* Travelling data pulse along active rail */}
              <circle
                cx={activeLineEnd}
                cy="72"
                r="26"
                fill="rgba(13, 148, 136, 0.14)"
                style={{ transition: 'cx 450ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              />

              {/* Directional chevrons between nodes */}
              {nodeXs.slice(0, 6).map((x, i) => {
                const midX = x + 75;
                const reached = i < activeIndex;
                return (
                  <path
                    key={`arrow-${i}`}
                    d={`M ${midX - 5} 66 L ${midX + 3} 72 L ${midX - 5} 78`}
                    fill="none"
                    stroke={reached ? '#0F766E' : '#CBD5E1'}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                );
              })}

              {/* 7 Interactive SVG Nodes */}
              {steps.map((step, idx) => {
                const cx = nodeXs[idx];
                const isActive = idx === activeIndex;
                const isCompleted = idx < activeIndex;
                const isHighlightStep = idx === 4; // AI Triage node

                return (
                  <g
                    key={step.stepNumber}
                    className="cursor-pointer"
                    onClick={() => {
                      setActiveIndex(idx);
                      setIsPlaying(false);
                    }}
                  >
                    <circle
                      cx={cx}
                      cy="72"
                      r={isActive ? 22 : 18}
                      fill={
                        isActive
                          ? isHighlightStep
                            ? '#B45309'
                            : '#0B1F3A'
                          : isCompleted
                          ? '#0F766E'
                          : '#FFFFFF'
                      }
                      stroke={
                        isActive
                          ? isHighlightStep
                            ? '#B45309'
                            : '#0B1F3A'
                          : isCompleted
                          ? '#0F766E'
                          : '#94A3B8'
                      }
                      strokeWidth="2.5"
                      style={{ transition: 'all 220ms ease' }}
                    />
                    <text
                      x={cx}
                      y="76"
                      textAnchor="middle"
                      fill={isActive || isCompleted ? '#FFFFFF' : '#0B1F3A'}
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {step.stepNumber}
                    </text>
                    <text
                      x={cx}
                      y="114"
                      textAnchor="middle"
                      fill={isActive ? '#0B1F3A' : '#334155'}
                      fontSize="12"
                      fontWeight={isActive ? '700' : '600'}
                    >
                      {step.shortTitle}
                    </text>
                    <text
                      x={cx}
                      y="132"
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="10"
                    >
                      {idx === 0
                        ? 'Hospital'
                        : idx === 1
                        ? 'Kit setup'
                        : idx === 2
                        ? 'IoT vitals'
                        : idx === 3
                        ? 'App prompt'
                        : idx === 4
                        ? 'Risk score'
                        : idx === 5
                        ? 'Clinician'
                        : 'GP summary'}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Accessible Keyboard Tab Buttons for all 7 Steps */}
          <div
            role="tablist"
            aria-label="Seven-step CareBridge user journey"
            className="no-print grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-6"
          >
            {steps.map((step, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveIndex(idx);
                    setIsPlaying(false);
                  }}
                  className={`px-3 py-2.5 text-left rounded-md border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F766E] ${
                    isSelected
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-[#F8FAFC] text-[#0B1F3A] border-[#E2E8F0] hover:bg-[#F1F5F9]'
                  }`}
                >
                  <span
                    className={`block text-[10px] font-mono tabular-nums ${
                      isSelected ? 'text-[#5EEAD4]' : 'text-[#0F766E]'
                    }`}
                  >
                    Step {step.stepNumber}
                  </span>
                  <span className="block text-xs font-bold truncate mt-0.5">{step.shortTitle}</span>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Panel */}
          <div
            role="tabpanel"
            aria-live="polite"
            className="no-print bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-[#E2E8F0]">
              <div>
                <p className="text-xs font-mono text-[#0F766E] tabular-nums">
                  Step {activeStep.stepNumber} of 07 · Lead Actor: {activeStep.actor}
                </p>
                <h4 className="text-xl font-bold text-[#0B1F3A] mt-0.5">{activeStep.title}</h4>
              </div>
              <span className="text-xs font-mono text-[#475569] tabular-nums">
                Progress: {Math.round(progressRatio * 100)}%
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-[#E2E8F0] rounded-md p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E] mb-1.5">
                  Patient Experience
                </p>
                <p className="text-sm leading-relaxed text-[#334155]">{activeStep.patientAction}</p>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-md p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B1F3A] mb-1.5">
                  CareBridge System &amp; AI
                </p>
                <p className="text-sm leading-relaxed text-[#334155]">{activeStep.systemAction}</p>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-md p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B45309] mb-1.5">
                  Clinician Workflow
                </p>
                <p className="text-sm leading-relaxed text-[#334155]">
                  {activeStep.clinicianAction}
                </p>
              </div>
            </div>
          </div>

          {/* Complete 7-Step Table for Print Export */}
          <div className="hidden print:block mt-6 border border-[#CBD5E1] rounded-md overflow-hidden">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr className="bg-[#F1F5F9] border-b border-[#CBD5E1]">
                  <th className="p-2 font-semibold">Step</th>
                  <th className="p-2 font-semibold">Patient</th>
                  <th className="p-2 font-semibold">System / AI</th>
                  <th className="p-2 font-semibold">Clinician</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {steps.map((st) => (
                  <tr key={st.stepNumber}>
                    <td className="p-2 font-semibold align-top">
                      {st.stepNumber}. {st.title}
                    </td>
                    <td className="p-2 align-top">{st.patientAction}</td>
                    <td className="p-2 align-top">{st.systemAction}</td>
                    <td className="p-2 align-top">{st.clinicianAction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Short Patient & Clinician Personas (Elderly Patient, Virtual-Ward Nurse, NHS Ops Manager) */}
        <div className="mb-10">
          <h3 className="text-xl font-bold text-[#0B1F3A] mb-4">{USERS_DATA.personasHeading}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {USERS_DATA.personas.map((persona) => (
              <article
                key={persona.id}
                className="bg-white border border-[#CBD5E1] rounded-lg p-6 flex flex-col justify-between hover:border-[#0F766E]/60 transition-colors print-avoid-break"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                    {persona.roleTitle}
                  </p>
                  <h4 className="text-xl font-bold text-[#0B1F3A] mt-1">{persona.name}</h4>
                  <p className="text-xs text-[#475569] mt-1 pb-3 border-b border-[#E2E8F0]">
                    {persona.ageOrContext}
                  </p>

                  <div className="mt-4 space-y-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                        Challenge
                      </p>
                      <p className="text-sm leading-relaxed text-[#334155] mt-0.5">
                        {persona.situation}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
                        How CareBridge Helps
                      </p>
                      <p className="text-sm leading-relaxed text-[#0B1F3A] font-medium mt-0.5">
                        {persona.howCareBridgeHelps}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Broader NHS Stakeholder Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {USERS_DATA.targetGroups.map((group) => (
            <article
              key={group.id}
              className="bg-white border border-[#E2E8F0] rounded-md p-5 flex flex-col justify-between print-avoid-break"
            >
              <div>
                <h4 className="text-sm font-bold text-[#0B1F3A] mb-2">{group.group}</h4>
                <p className="text-xs leading-relaxed text-[#475569] mb-3">
                  <strong className="text-[#0B1F3A]">Need:</strong> {group.primaryNeed}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-[#0F766E] pt-2.5 border-t border-[#E2E8F0]">
                {group.careBridgeFeature}
              </p>
            </article>
          ))}
        </div>

        <ResearchSummaryBox evidence={JOURNEY_DATA.keyEvidence} />
      </div>
    </section>
  );
}
