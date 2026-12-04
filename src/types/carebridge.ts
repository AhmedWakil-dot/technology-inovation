export interface KeyEvidenceItem {
  title: string;
  summary: string;
  citationTag: string;
}

export interface MockPatientCase {
  id: string;
  label: string;
  wardName: string;
  cohortType: string;
  triageStatus: 'Stable' | 'Review Required';
  riskLevel: string;
  heartRate: string;
  spo2: string;
  respiratoryRate: string;
  temperature: string;
  movementLevel: string;
  symptomNote: string;
  aiAssessment: string;
}

export interface ArchitectureComponent {
  id: string;
  stepNumber: string;
  title: string;
  shortLabel: string;
  plainLanguageExplanation: string;
  technicalDetail: string;
  citation: string;
}

export interface JourneyStep {
  stepNumber: string;
  title: string;
  actor: string;
  patientAction: string;
  systemAction: string;
  clinicianAction: string;
}

export interface MaturityStage {
  stage: number;
  name: string;
  shortDescription: string;
  technologyCapability: string;
  peopleProcessCapability: string;
  dataGovernanceCapability: string;
  highlightTag?: string;
}

export interface EvaluationMatrixRow {
  domain: string;
  benefit: string;
  riskOrChallenge: string;
  mitigationStrategy: string;
}

export type ReferenceCategory = 'Policy & NHS' | 'Peer-Reviewed' | 'Digital Health & WHO';

export interface ApaReferenceEntry {
  id: string;
  category: ReferenceCategory;
  citation: string;
  url?: string;
  urlLabel?: string;
  verificationNote?: string;
}

export interface AiUsageRecord {
  id: string;
  toolName: string;
  areaUsed: string;
  howApplied: string;
  authorReviewAction: string;
}
