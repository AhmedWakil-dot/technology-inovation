import { useState } from 'react';
import { Eye, EyeOff, FileText, Network } from 'lucide-react';
import { ARTEFACT_CONFIG } from '../../data/artefactConfig';
import { computeArtefactWordCount } from '../../utils/wordCount';

interface HeroFrontispieceProps {
  showDraftMarkers: boolean;
  onToggleDraftMarkers: () => void;
  onExportPdf: () => void;
}

export function HeroFrontispiece({
  showDraftMarkers,
  onToggleDraftMarkers,
  onExportPdf,
}: HeroFrontispieceProps) {
  const [imageError, setImageError] = useState(false);
  const { totalWords } = computeArtefactWordCount();

  return (
    <section id="top" className="pt-10 pb-14 lg:pt-14 lg:pb-16">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Institutional Kicker */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.12em] uppercase text-[#57534E] mb-6">
          <span>{ARTEFACT_CONFIG.moduleTitle}</span>
          <span aria-hidden="true">·</span>
          <span>{ARTEFACT_CONFIG.domainLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{ARTEFACT_CONFIG.submissionDate}</span>
        </div>

        {/* Asymmetric 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h1 className="font-serif text-[clamp(2.25rem,3.8vw,3.35rem)] font-semibold tracking-tight text-[#141413] leading-[1.12] [text-wrap:balance] mb-5">
                {ARTEFACT_CONFIG.assessmentTitle}
              </h1>

              <p className="text-lg text-[#57534E] leading-relaxed max-w-2xl mb-8">
                {ARTEFACT_CONFIG.subtitle}
              </p>

              {/* Editorial Abstract Box */}
              <div className="border-y border-[#E4E1D8] py-6 mb-8">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#1E3A8A] mb-2">
                  Executive Abstract
                </p>
                <p className="text-[15px] leading-[1.7] text-[#141413] max-w-prose">
                  {ARTEFACT_CONFIG.abstract}
                </p>
              </div>
            </div>

            {/* Workspace Toolbar (Below Fold / Hero Utility Controls) */}
            <div className="no-print flex flex-wrap items-center gap-3">
              <a
                href="#introduction"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Begin Reading Artefact</span>
              </a>

              <button
                type="button"
                onClick={onToggleDraftMarkers}
                aria-pressed={showDraftMarkers}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#141413] bg-white border border-[#E4E1D8] hover:bg-[#F2F0EA] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                {showDraftMarkers ? (
                  <Eye className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
                ) : (
                  <EyeOff className="w-4 h-4 text-[#57534E]" aria-hidden="true" />
                )}
                <span>{showDraftMarkers ? 'Draft Notes: Visible' : 'Submission Clean View'}</span>
              </button>

              <button
                type="button"
                onClick={onExportPdf}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#57534E] hover:text-[#141413] bg-transparent border border-[#E4E1D8] hover:bg-[#F2F0EA] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <span>Print / Save Blackboard PDF</span>
              </button>
            </div>
          </div>

          {/* Right Curatorial Frontispiece Plate */}
          <figure className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#E4E1D8] rounded-md p-4">
            <div className="relative flex-1 min-h-[280px] bg-[#F2F0EA] rounded-sm overflow-hidden">
              {!imageError ? (
                <img
                  src={ARTEFACT_CONFIG.heroImageSrc}
                  alt="Isometric technical schematic of instrumented freight crates and cross-border carriers linked to a distributed verification grid"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#57534E]">
                  <Network className="w-10 h-10 text-[#1E3A8A] mb-3" aria-hidden="true" />
                  <p className="font-serif text-base font-medium text-[#141413]">
                    TraceLedger Architectural Schematic
                  </p>
                  <p className="text-xs mt-1 max-w-xs">
                    IoT/NFC Edge Checkpoints → Permissioned Audit Trail → Predictive Risk Scoring
                  </p>
                </div>
              )}
            </div>
            <figcaption className="mt-3 text-xs font-serif italic text-[#57534E] leading-relaxed">
              {ARTEFACT_CONFIG.heroImageCaption}
            </figcaption>
          </figure>
        </div>

        {/* Full-Width Accession / Submission Metadata Strip */}
        <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E4E1D8] bg-white rounded-md divide-y sm:divide-y-0 sm:divide-x divide-[#E4E1D8]">
          <div className="p-4">
            <dt className="text-[11px] font-semibold tracking-widest uppercase text-[#57534E]">
              Module &amp; Level
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#141413] font-mono">
              {ARTEFACT_CONFIG.moduleCode}
            </dd>
          </div>
          <div className="p-4">
            <dt className="text-[11px] font-semibold tracking-widest uppercase text-[#57534E]">
              Author &amp; Student ID
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#141413]">
              {ARTEFACT_CONFIG.authorName}{' '}
              <span className="text-[#57534E] font-mono text-xs">{ARTEFACT_CONFIG.studentId}</span>
            </dd>
          </div>
          <div className="p-4">
            <dt className="text-[11px] font-semibold tracking-widest uppercase text-[#57534E]">
              Core Technology Stack
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#141413]">
              IoT/NFC · Ledger · Risk Scoring
            </dd>
          </div>
          <div className="p-4">
            <dt className="text-[11px] font-semibold tracking-widest uppercase text-[#57534E]">
              Artefact Volume
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#141413] tabular-nums">
              {totalWords.toLocaleString()} words{' '}
              <span className="text-[#57534E] font-normal">
                (Target: {ARTEFACT_CONFIG.targetWordEquivalent})
              </span>
            </dd>
          </div>
        </dl>

        {/* Quick 7-Element Assessment Index Strip */}
        <nav
          aria-label="Assessment sections contents"
          className="no-print mt-6 pt-5 border-t border-[#E4E1D8] flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          <span className="text-xs font-semibold tracking-wider uppercase text-[#57534E]">
            Assessment Contents:
          </span>
          {ARTEFACT_CONFIG.sectionNav.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="text-xs font-medium text-[#141413] hover:text-[#1E3A8A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {sec.shortLabel}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
