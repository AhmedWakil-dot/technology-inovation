import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Play, Pause, RotateCcw } from 'lucide-react';

const TOTAL_DURATION_MS = 12000;

interface ExplainerFrame {
  index: number;
  code: string;
  label: string;
  startMs: number;
  endMs: number;
  vitalsText: string;
  triageState: string;
  isAlert: boolean;
  caption: string;
}

const FRAMES: ExplainerFrame[] = [
  {
    index: 0,
    code: '01',
    label: 'Passive Home Capture',
    startMs: 0,
    endMs: 4000,
    vitalsText: 'HR 74 bpm · SpO₂ 97% · RR 16/min',
    triageState: 'Routine Monitoring',
    isAlert: false,
    caption:
      'Step 1: Arthur’s wrist wearable passively captures five vital signs at home alongside his 60-second morning symptom check-in.',
  },
  {
    index: 1,
    code: '02',
    label: 'AI Triage Detection',
    startMs: 4000,
    endMs: 8500,
    vitalsText: 'HR 104 bpm · SpO₂ 91% · RR 24/min',
    triageState: 'Early Risk Flagged',
    isAlert: true,
    caption:
      'Step 2: CareBridge AI detects a multi-parameter shift (falling SpO₂ plus elevated respiratory rate) and elevates Arthur in Nurse Priya’s queue.',
  },
  {
    index: 2,
    code: '03',
    label: 'Clinician Intervention',
    startMs: 8500,
    endMs: 12000,
    vitalsText: 'Video Review Logged · EPR Synced',
    triageState: 'Safe Home Plan Updated',
    isAlert: false,
    caption:
      'Step 3: Nurse Priya reviews the explainable trend, conducts a prompt video call, adjusts treatment, and avoids an emergency admission.',
  },
];

/**
 * Short Interactive Explainer Animation illustrating CareBridge's closed-loop NHS Virtual Ward workflow.
 */
export function CareBridgeExplainerAnimation() {
  const prefersReducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;

    let last = performance.now();
    let frameId: number;

    const loop = (now: number) => {
      const delta = now - last;
      last = now;
      setElapsedMs((prev) => (prev + delta) % TOTAL_DURATION_MS);
      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, prefersReducedMotion]);

  const activeFrame =
    FRAMES.find((f) => elapsedMs >= f.startMs && elapsedMs < f.endMs) ?? FRAMES[0];

  const progressPct = Math.min(100, Math.max(0, (elapsedMs / TOTAL_DURATION_MS) * 100));

  // Signal packet X coordinate travelling across the 4-node architecture
  let packetX = 110;
  if (elapsedMs < 4000) {
    packetX = 110 + (elapsedMs / 4000) * 230;
  } else if (elapsedMs < 8500) {
    packetX = 340 + ((elapsedMs - 4000) / 4500) * 230;
  } else {
    packetX = 570 + ((elapsedMs - 8500) / 3500) * 120;
  }

  return (
    <div className="bg-white border border-[#CBD5E1] rounded-lg overflow-hidden print-avoid-break">
      {/* Screen Interactive Player */}
      <div className="no-print">
        <div className="px-5 py-3.5 bg-[#0B1F3A] text-white flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wide">
              Short Explainer Animation: CareBridge in Action
            </p>
            <p className="text-[11px] font-mono text-[#5EEAD4]">
              Scene {activeFrame.code} · {activeFrame.label}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-slate-300 tabular-nums mr-1">
              {(elapsedMs / 1000).toFixed(1)}s / 12.0s
            </span>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] bg-white hover:bg-slate-100 rounded-sm transition-colors cursor-pointer"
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
                setElapsedMs(0);
                setIsPlaying(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#16335B] hover:bg-[#1E4478] rounded-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Replay</span>
            </button>
          </div>
        </div>

        {/* 16:9 Architectural Motion Canvas */}
        <div className="w-full aspect-[16/9] bg-[#F8FAFC]">
          <svg
            viewBox="0 0 800 450"
            className="w-full h-full block"
            role="img"
            aria-label="Animated CareBridge explainer showing home wearable telemetry flowing through AI triage to an NHS virtual ward clinician"
          >
            <defs>
              <pattern id="carebridge-grid" width="36" height="36" patternUnits="userSpaceOnUse">
                <path
                  d="M 36 0 L 0 0 0 36"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="0.7"
                />
              </pattern>
            </defs>
            <rect width="800" height="450" fill="url(#carebridge-grid)" />

            {/* Top Live State Strip */}
            <rect
              x="44"
              y="30"
              width="712"
              height="96"
              rx="6"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <text
              x="64"
              y="56"
              fill="#475569"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="1"
            >
              ILLUSTRATIVE PATIENT PATHWAY TELEMETRY · ARTHUR (COPD VIRTUAL WARD)
            </text>
            <text
              x="64"
              y="88"
              fill="#0B1F3A"
              fontSize="18"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              {activeFrame.vitalsText}
            </text>
            <text
              x="64"
              y="110"
              fill={activeFrame.isAlert ? '#B45309' : '#0F766E'}
              fontSize="12"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Triage Status: {activeFrame.triageState}
            </text>

            {/* Horizontal Pipeline Track */}
            <line x1="110" y1="255" x2="690" y2="255" stroke="#CBD5E1" strokeWidth="3" />
            <line
              x1="110"
              y1="255"
              x2={packetX}
              y2="255"
              stroke={activeFrame.isAlert ? '#B45309' : '#0D9488'}
              strokeWidth="3"
            />

            {/* 4 Architectural Nodes */}
            {[
              { x: 110, title: 'Home Wearable', sub: '5 Continuous Vitals', step: 0 },
              { x: 300, title: 'Secure Cloud', sub: 'Encrypted HL7 FHIR', step: 0 },
              { x: 490, title: 'AI Triage Layer', sub: 'Baseline Comparison', step: 1 },
              { x: 690, title: 'Ward Clinician', sub: 'Timely Intervention', step: 2 },
            ].map((node, i) => {
              const highlighted = activeFrame.index >= node.step;
              const alertBorder = i === 2 && activeFrame.isAlert;
              return (
                <g key={node.title}>
                  <rect
                    x={node.x - 74}
                    y="168"
                    width="148"
                    height="64"
                    rx="5"
                    fill="#FFFFFF"
                    stroke={alertBorder ? '#B45309' : highlighted ? '#0F766E' : '#CBD5E1'}
                    strokeWidth={highlighted ? '1.8' : '1.1'}
                  />
                  <text
                    x={node.x}
                    y="194"
                    textAnchor="middle"
                    fill="#0B1F3A"
                    fontSize="12.5"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {node.title}
                  </text>
                  <text
                    x={node.x}
                    y="214"
                    textAnchor="middle"
                    fill="#475569"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {node.sub}
                  </text>
                  <circle
                    cx={node.x}
                    cy="255"
                    r="6"
                    fill={alertBorder ? '#B45309' : highlighted ? '#0D9488' : '#FFFFFF'}
                    stroke={alertBorder ? '#B45309' : '#0F766E'}
                    strokeWidth="2"
                  />
                </g>
              );
            })}

            {/* Moving Telemetry Data Packet */}
            <g transform={`translate(${packetX - 20}, 272)`}>
              <motion.rect
                x="-3"
                y="-3"
                width="46"
                height="28"
                rx="5"
                fill="none"
                stroke={activeFrame.isAlert ? '#B45309' : '#0D9488'}
                strokeWidth="1.4"
                animate={{ opacity: [0.8, 0.2, 0.8] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
              <rect
                x="0"
                y="0"
                width="40"
                height="22"
                rx="3"
                fill={activeFrame.isAlert ? '#FEF3C7' : '#0B1F3A'}
                stroke={activeFrame.isAlert ? '#B45309' : '#0B1F3A'}
                strokeWidth="1.2"
              />
              <text
                x="20"
                y="14"
                textAnchor="middle"
                fill={activeFrame.isAlert ? '#92400E' : '#FFFFFF'}
                fontSize="8.5"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="600"
              >
                {activeFrame.isAlert ? 'FLAG' : 'SYNC'}
              </text>
            </g>

            {/* Outcome Summary Bar inside SVG */}
            <rect
              x="44"
              y="346"
              width="712"
              height="68"
              rx="6"
              fill={activeFrame.isAlert ? '#FEF3C7' : '#F0FDFA'}
              stroke={activeFrame.isAlert ? '#F59E0B' : '#0D9488'}
              strokeWidth="1.2"
            />
            <text
              x="64"
              y="374"
              fill={activeFrame.isAlert ? '#92400E' : '#0F766E'}
              fontSize="11"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              {activeFrame.isAlert
                ? 'CLINICAL PRIORITY ALERT: SpO₂ drop + elevated RR surfaced for immediate nurse review'
                : activeFrame.index === 2
                ? 'OUTCOME: Prompt home clinical review completed · Unnecessary A&E transfer avoided'
                : 'CONTINUOUS CARE: Passive telemetry & daily symptom check-in synced to NHS EPR'}
            </text>
            <text
              x="64"
              y="396"
              fill="#334155"
              fontSize="11"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {activeFrame.caption}
            </text>
          </svg>
        </div>

        {/* Scrubber & Chapter Controls */}
        <div className="p-4 bg-white border-t border-[#E2E8F0] space-y-3">
          <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0D9488] transition-[width] duration-75"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {FRAMES.map((frame) => {
              const selected = frame.index === activeFrame.index;
              return (
                <button
                  key={frame.code}
                  type="button"
                  onClick={() => setElapsedMs(frame.startMs + 50)}
                  className={`text-left px-3 py-2 rounded-sm border text-xs transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] font-semibold'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:text-[#0B1F3A]'
                  }`}
                >
                  <span className="font-mono text-[#0D9488] mr-1.5">{frame.code}.</span>
                  <span>{frame.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Print Storyboard Fallback */}
      <div className="hidden print:block p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-3">
          CareBridge Explainer Animation Summary (3 Key Frames)
        </p>
        <div className="grid grid-cols-3 gap-3">
          {FRAMES.map((f) => (
            <div key={f.code} className="border border-[#E2E8F0] rounded-sm p-3">
              <p className="text-xs font-bold text-[#0B1F3A]">
                {f.code}. {f.label}
              </p>
              <p className="text-[11px] font-mono text-[#0F766E] mt-1">{f.vitalsText}</p>
              <p className="text-[11px] text-[#334155] mt-1">{f.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
