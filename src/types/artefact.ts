export interface MarginNote {
  id: string;
  label: string;
  text: string;
  isDraftMarker?: boolean;
}

export interface StakeholderImpact {
  id: string;
  role: string;
  currentPainPoint: string;
  legacyFailureMode: string;
  operationalImpact: string;
  proposedShift: string;
}

export interface TechLayer {
  id: string;
  index: string;
  name: string;
  componentSummary: string;
  mechanism: string;
  rationale: string;
  keySpecification: string;
}

export interface TradeOffItem {
  dimension: string;
  optionA: string;
  optionB: string;
  selectedApproach: string;
  justification: string;
}

export interface JourneyStage {
  id: string;
  stepNumber: string;
  title: string;
  actor: string;
  inputs: string[];
  processing: string;
  outputs: string[];
  latencyTarget: string;
}

export interface MediaPlaceholderOption {
  id: string;
  label: string;
  recommendedDurationOrFormat: string;
  aspectRatioLabel: string;
  framingGuidance: string;
  deliverableChecklist: string[];
}

export interface PresentationSegment {
  timeRange: string;
  title: string;
  visualCue: string;
  talkingPoints: string[];
}

export interface MaturityDimensionDetail {
  dimension: string;
  description: string;
}

export interface MaturityStage {
  stage: number;
  name: string;
  shortLabel: string;
  statusTag?: 'Current Baseline' | 'Proposed Solution Target';
  summary: string;
  characteristics: MaturityDimensionDetail[];
}

export type ReferenceCategory = 'Academic' | 'Industry & Standards' | 'Regulatory';

export interface ApaReference {
  id: string;
  category: ReferenceCategory;
  citation: string;
  doiOrUrl?: string;
  verificationNote: string;
}

export interface AiPromptLogEntry {
  id: string;
  date: string;
  tool: string;
  workflowStage: string;
  promptSummary: string;
  outputSummary: string;
  authorVerification: string;
}
