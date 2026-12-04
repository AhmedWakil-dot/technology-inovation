import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Play, Pause, RotateCcw } from 'lucide-react';

const TOTAL_DURATION_MS = 12000;

interface SceneMeta {
  index: number;
  stageCode: string;
  title: string;
  startMs: number;
  endMs: number;
  caption: string;
  batchState: string;
  riskScore: number;
  riskLabel: 'Low Risk' | 'High Risk' | 'Resolved';
  nfcStatus: string;
}

const SCENES: SceneMeta[] = [
  {
    index: 0,
    stageCode: '01',
    title: 'Dispatch & Tagging',
    startMs: 0,
    endMs: 4000,
    caption:
      'Origin warehouse pairs cryptographic NFC seal and IoT beacon to LOT-EU-4092, anchoring the genesis custody record on the permissioned ledger.',
    batchState: 'Dispatched · Genesis Anchored',
    riskScore: 12,
    riskLabel: 'Low Risk',
    nfcStatus: 'NFC Key Bound · Valid',
  },
  {
    index: 1,
    stageCode: '02',
    title: 'Transit Checkpoints & Anomaly Flags',
    startMs: 4000,
    endMs: 8500,
    caption:
      'During cross-border transit, an unscheduled 4-hour customs dwell and light-seal trigger elevate the predictive risk score to 78/100 and flag compliance.',
    batchState: 'In-Transit · Dwell & Seal Anomaly',
    riskScore: 78,
    riskLabel: 'High Risk',
    nfcStatus: 'Light-Seal Breach Flagged',
  },
  {
    index: 2,
    stageCode: '03',
    title: 'Risk Triage & Instant Audit Trail',
    startMs: 8500,
    endMs: 12000,
    caption:
      'Compliance team triages the high-risk alert, verifies the destination NFC counter, and exports a tamper-evident audit dossier in under 10 seconds.',
    batchState: 'Triaged · Audit Trail Exported',
    riskScore: 24,
    riskLabel: 'Resolved',
    nfcStatus: 'Counter Verified · PDF Ready',
  },
];

export function TraceLedgerAnimation() {
  const prefersReducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;

    let lastTick = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const delta = now - lastTick;
      lastTick = now;
      setElapsedMs((prev) => (prev + delta) % TOTAL_DURATION_MS);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, prefersReducedMotion]);

  const currentScene =
    SCENES.find((s) => elapsedMs >= s.startMs && elapsedMs < s.endMs) ?? SCENES[0];

  const progressPct = Math.min(100, Math.max(0, (elapsedMs / TOTAL_DURATION_MS) * 100));

  // Crate X position along the corridor (from x=110 at 0s -> x=390 at 4.5s -> pause at customs -> x=680 at 9.5s)
  let crateX = 110;
  if (elapsedMs < 4000) {
    crateX = 110 + (elapsedMs / 4000) * 265;
  } else if (elapsedMs < 7500) {
    // Dwell at border checkpoint (x = 375 -> 405)
    crateX = 375 + ((elapsedMs - 4000) / 3500) * 30;
  } else if (elapsedMs < 10200) {
    crateX = 405 + ((elapsedMs - 7500) / 2700) * 265;
  } else {
    crateX = 670;
  }

  const isAnomalyActive = currentScene.index === 1;
  const isResolved = currentScene.index === 2;

  const handleSelectScene = (scene: SceneMeta) => {
    setElapsedMs(scene.startMs + 50);
  };

  const handleReplay = () => {
    setElapsedMs(0);
    setIsPlaying(true);
  };

  return (
    <div className="bg-[#FAF9F6] border border-[#E4E1D8] rounded-md overflow-hidden">
      {/* Screen Interactive Player */}
      <div className="no-print">
        {/* Top Metadata & Playback Bar */}
        <div className="px-5 py-3 bg-white border-b border-[#E4E1D8] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs">
            <span className="font-mono font-medium text-[#1E3A8A]">
              Animated Walkthrough · Stage {currentScene.stageCode}
            </span>
            <span aria-hidden="true" className="text-[#57534E]">
              ·
            </span>
            <span className="font-medium text-[#141413]">{currentScene.title}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#57534E] tabular-nums mr-1">
              {(elapsedMs / 1000).toFixed(1)}s / {(TOTAL_DURATION_MS / 1000).toFixed(1)}s
            </span>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-sm transition-colors cursor-pointer"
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
              onClick={handleReplay}
              aria-label="Replay animation from start"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#141413] bg-[#F2F0EA] hover:bg-[#E4E1D8] rounded-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Replay</span>
            </button>
          </div>
        </div>

        {/* 16:9 Architectural SVG Canvas */}
        <div className="relative w-full aspect-[16/9] bg-[#FAF9F6] overflow-hidden">
          <svg
            viewBox="0 0 800 450"
            className="w-full h-full block"
            role="img"
            aria-label="Animated TraceLedger workflow showing Dispatch and Tagging, Transit Checkpoints and Anomaly Flags, and Risk Triage with Instant Audit Trail"
          >
            {/* Subtle Architectural Grid */}
            <defs>
              <pattern id="editorial-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="#E4E1D8"
                  strokeWidth="0.6"
                />
              </pattern>
            </defs>
            <rect width="800" height="450" fill="url(#editorial-grid)" />

            {/* Upper Ledger & Scoring Plane */}
            <rect
              x="44"
              y="28"
              width="712"
              height="148"
              rx="6"
              fill="#FFFFFF"
              stroke="#E4E1D8"
              strokeWidth="1.2"
            />
            <text
              x="64"
              y="52"
              fill="#57534E"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="1.2"
            >
              TRACELEDGER VERIFICATION &amp; RISK ENGINE (ILLUSTRATIVE TELEMETRY)
            </text>

            {/* Telemetry Card 1: Batch & Custody */}
            <rect
              x="64"
              y="68"
              width="210"
              height="90"
              rx="4"
              fill="#FAF9F6"
              stroke="#E4E1D8"
              strokeWidth="1"
            />
            <text x="78" y="88" fill="#57534E" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
              CONSIGNMENT LOT
            </text>
            <text
              x="78"
              y="110"
              fill="#141413"
              fontSize="15"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              LOT-EU-4092
            </text>
            <text
              x="78"
              y="134"
              fill={isAnomalyActive ? '#991B1B' : '#1E3A8A'}
              fontSize="11"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {currentScene.batchState}
            </text>

            {/* Telemetry Card 2: Permissioned Audit Trail */}
            <rect
              x="294"
              y="68"
              width="212"
              height="90"
              rx="4"
              fill="#FAF9F6"
              stroke={isResolved ? '#1E3A8A' : '#E4E1D8'}
              strokeWidth={isResolved ? '1.5' : '1'}
            />
            <text x="308" y="88" fill="#57534E" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
              PERMISSIONED AUDIT TRAIL
            </text>
            {/* 3 Ledger Block Nodes */}
            {[0, 1, 2].map((blockIdx) => {
              const isLit = currentScene.index >= blockIdx;
              const bx = 308 + blockIdx * 62;
              return (
                <g key={blockIdx}>
                  <rect
                    x={bx}
                    y="102"
                    width="48"
                    height="26"
                    rx="3"
                    fill={isLit ? '#1E3A8A' : '#FFFFFF'}
                    stroke={isLit ? '#1E3A8A' : '#D6D3CD'}
                    strokeWidth="1.2"
                  />
                  <text
                    x={bx + 24}
                    y="119"
                    textAnchor="middle"
                    fill={isLit ? '#FFFFFF' : '#57534E'}
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    BLK-0{blockIdx + 1}
                  </text>
                  {blockIdx < 2 && (
                    <line
                      x1={bx + 48}
                      y1="115"
                      x2={bx + 62}
                      y2="115"
                      stroke={currentScene.index > blockIdx ? '#1E3A8A' : '#D6D3CD'}
                      strokeWidth="1.5"
                    />
                  )}
                </g>
              );
            })}
            <text x="308" y="146" fill="#57534E" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              {currentScene.nfcStatus}
            </text>

            {/* Telemetry Card 3: Predictive Risk Score */}
            <rect
              x="526"
              y="68"
              width="210"
              height="90"
              rx="4"
              fill={isAnomalyActive ? '#FEF2F2' : '#FAF9F6'}
              stroke={isAnomalyActive ? '#991B1B' : '#E4E1D8'}
              strokeWidth={isAnomalyActive ? '1.5' : '1'}
            />
            <text x="540" y="88" fill="#57534E" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
              PREDICTIVE RISK SCORE
            </text>
            <text
              x="540"
              y="116"
              fill={isAnomalyActive ? '#991B1B' : '#141413'}
              fontSize="22"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              {currentScene.riskScore}/100
            </text>
            <text
              x="640"
              y="114"
              fill={isAnomalyActive ? '#991B1B' : '#1E3A8A'}
              fontSize="11"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {currentScene.riskLabel}
            </text>
            {/* Risk Bar Track */}
            <rect x="540" y="132" width="180" height="8" rx="2" fill="#E4E1D8" />
            <motion.rect
              x="540"
              y="132"
              height="8"
              rx="2"
              animate={{
                width: (currentScene.riskScore / 100) * 180,
                fill: isAnomalyActive ? '#991B1B' : '#1E3A8A',
              }}
              transition={{ duration: 0.45 }}
            />

            {/* Vertical Data Connectors from Corridor to Ledger */}
            <line
              x1="120"
              y1="262"
              x2="120"
              y2="176"
              stroke={currentScene.index >= 0 ? '#1E3A8A' : '#D6D3CD'}
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <line
              x1="400"
              y1="262"
              x2="400"
              y2="176"
              stroke={isAnomalyActive ? '#991B1B' : currentScene.index >= 1 ? '#1E3A8A' : '#D6D3CD'}
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <line
              x1="680"
              y1="262"
              x2="680"
              y2="176"
              stroke={isResolved ? '#1E3A8A' : '#D6D3CD'}
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />

            {/* Physical Cross-Border Corridor Track */}
            <line x1="80" y1="336" x2="720" y2="336" stroke="#D6D3CD" strokeWidth="3" />
            <line
              x1="80"
              y1="336"
              x2={crateX}
              y2="336"
              stroke={isAnomalyActive ? '#991B1B' : '#1E3A8A'}
              strokeWidth="3"
            />

            {/* Checkpoint Nodes: 1. Origin, 2. Border, 3. Compliance Hub */}
            {[
              { x: 120, code: '01', label: 'Origin Depot', sub: 'Dispatch & NFC Tag' },
              { x: 400, code: '02', label: 'Border Hub', sub: 'Checkpoint & Anomaly' },
              { x: 680, code: '03', label: 'Compliance Dock', sub: 'Triage & Audit PDF' },
            ].map((node, idx) => {
              const isActiveNode = currentScene.index === idx;
              const isBorderWarning = idx === 1 && isAnomalyActive;
              return (
                <g key={node.code}>
                  <rect
                    x={node.x - 68}
                    y="262"
                    width="136"
                    height="56"
                    rx="4"
                    fill="#FFFFFF"
                    stroke={
                      isBorderWarning ? '#991B1B' : isActiveNode ? '#1E3A8A' : '#E4E1D8'
                    }
                    strokeWidth={isActiveNode ? '1.8' : '1.1'}
                  />
                  <text
                    x={node.x}
                    y="282"
                    textAnchor="middle"
                    fill={isBorderWarning ? '#991B1B' : '#1E3A8A'}
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                    fontWeight="600"
                  >
                    STAGE {node.code}
                  </text>
                  <text
                    x={node.x}
                    y="298"
                    textAnchor="middle"
                    fill="#141413"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x}
                    y="311"
                    textAnchor="middle"
                    fill="#57534E"
                    fontSize="9.5"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {node.sub}
                  </text>

                  {/* Node Anchor on Corridor */}
                  <circle
                    cx={node.x}
                    cy="336"
                    r="6"
                    fill={
                      isBorderWarning
                        ? '#991B1B'
                        : currentScene.index >= idx
                        ? '#1E3A8A'
                        : '#FFFFFF'
                    }
                    stroke={isBorderWarning ? '#991B1B' : '#1E3A8A'}
                    strokeWidth="2"
                  />
                </g>
              );
            })}

            {/* Moving Instrumented Freight Crate */}
            <g transform={`translate(${crateX - 24}, 348)`}>
              {/* NFC Scan Wave Ring during checkpoint moments */}
              {(currentScene.index === 0 || isAnomalyActive || isResolved) && (
                <motion.rect
                  x="-4"
                  y="-4"
                  width="56"
                  height="38"
                  rx="6"
                  fill="none"
                  stroke={isAnomalyActive ? '#991B1B' : '#1E3A8A'}
                  strokeWidth="1.4"
                  initial={{ opacity: 0.7, scale: 0.96 }}
                  animate={{ opacity: [0.75, 0.15, 0.75], scale: [0.96, 1.06, 0.96] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
              )}

              <rect
                x="0"
                y="0"
                width="48"
                height="30"
                rx="3"
                fill="#FFFFFF"
                stroke={isAnomalyActive ? '#991B1B' : '#141413'}
                strokeWidth="1.6"
              />
              {/* Crate Cross-Bracing */}
              <line x1="0" y1="10" x2="48" y2="10" stroke="#E4E1D8" strokeWidth="1" />
              {/* NFC Chip Icon on Crate */}
              <rect
                x="32"
                y="14"
                width="10"
                height="10"
                rx="1.5"
                fill={isAnomalyActive ? '#991B1B' : '#1E3A8A'}
              />
              <text
                x="6"
                y="23"
                fill="#141413"
                fontSize="8.5"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="600"
              >
                NFC
              </text>
            </g>

            {/* Bottom Event Callout Banner inside SVG */}
            <rect
              x="44"
              y="398"
              width="712"
              height="34"
              rx="4"
              fill={isAnomalyActive ? '#FEF2F2' : '#FFFFFF'}
              stroke={isAnomalyActive ? '#991B1B' : '#E4E1D8'}
              strokeWidth="1"
            />
            <text
              x="60"
              y="419"
              fill={isAnomalyActive ? '#991B1B' : '#1E3A8A'}
              fontSize="10.5"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="600"
            >
              {isAnomalyActive
                ? 'ANOMALY FLAG: +4.0h Border Dwell & Light-Seal Trigger -> Compliance Alerted'
                : isResolved
                ? 'AUDIT OUTPUT: Cryptographic Provenance Verified -> Instant PDF Dossier Exported'
                : 'DISPATCH EVENT: NFC Tag Bound to LOT-EU-4092 -> Ledger Genesis Recorded'}
            </text>
          </svg>
        </div>

        {/* Interactive Timeline Progress & Stage Scrubber */}
        <div className="bg-white border-t border-[#E4E1D8] px-5 py-4 space-y-3">
          {/* Thin Timeline Bar */}
          <div className="w-full h-1.5 bg-[#E4E1D8] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1E3A8A] transition-[width] duration-75 ease-linear"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Clickable Stage Jump Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {SCENES.map((scene) => {
              const active = scene.index === currentScene.index;
              return (
                <button
                  key={scene.stageCode}
                  type="button"
                  onClick={() => handleSelectScene(scene)}
                  className={`text-left px-3 py-2 rounded-sm border text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1E3A8A]/8 border-[#1E3A8A] text-[#141413] font-semibold'
                      : 'bg-[#FAF9F6] border-[#E4E1D8] text-[#57534E] hover:text-[#141413]'
                  }`}
                >
                  <span className="font-mono text-[#1E3A8A] mr-1.5">{scene.stageCode}.</span>
                  <span>{scene.title}</span>
                </button>
              );
            })}
          </div>

          {/* Synchronised Narration Caption */}
          <p className="text-xs leading-relaxed text-[#141413] pt-1">
            <strong className="text-[#1E3A8A]">Narration Caption:</strong> {currentScene.caption}
          </p>
        </div>
      </div>

      {/* Print-Safe Static Storyboard for Blackboard PDF Export */}
      <div className="hidden print:block p-5 bg-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] mb-3">
          Short System Animation Storyboard (Interactive in Web Artefact)
        </p>
        <div className="grid grid-cols-3 gap-3">
          {SCENES.map((scene) => (
            <div key={scene.stageCode} className="border border-[#E4E1D8] rounded-sm p-3">
              <p className="text-[11px] font-mono text-[#1E3A8A]">
                Frame {scene.stageCode} · {scene.title}
              </p>
              <p className="text-[11px] text-[#141413] mt-1">{scene.caption}</p>
              <p className="text-[10px] font-mono text-[#57534E] mt-1.5">
                Risk Score: {scene.riskScore}/100 ({scene.riskLabel})
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
