import { JourneyStep, KeyEvidenceItem } from '../types/carebridge';

/**
 * Section 3: How It Works
 * 7-step left-to-right animated user journey linking home monitoring to NHS virtual ward care.
 */
export const JOURNEY_DATA = {
  sectionNumber: '03',
  title: 'How It Works',
  subtitle:
    'An animated seven-step patient and clinician user journey alongside core NHS stakeholder personas.',
  intro:
    'Strong user experience (UX) and realistic service design determine whether remote monitoring supports patients safely or adds friction for busy teams (World Health Organization, 2025). The seven-step journey below traces a complete episode of CareBridge virtual ward care from hospital enrollment to safe discharge back to primary care.',
  steps: [
    {
      stepNumber: '01',
      shortTitle: 'Enrol',
      title: 'Virtual Ward Enrolment',
      actor: 'Hospital / Community Clinician',
      patientAction:
        'Agrees to home-based virtual ward care with informed consent instead of a prolonged inpatient stay (NHS England, 2026).',
      systemAction:
        'Creates a CareBridge patient profile via Electronic Patient Record (EPR) integration and assigns pathway-specific monitoring protocols (Duncan et al., 2022).',
      clinicianAction:
        'Assesses clinical suitability, home safety, accessibility preferences, and informal carer support before discharge.',
    },
    {
      stepNumber: '02',
      shortTitle: 'Onboard',
      title: 'Kit Handover & Setup',
      actor: 'Patient, Carer & Support Staff',
      patientAction:
        'Receives a pre-paired CareBridge wearable sensor and optional cellular tablet with plain-English visual setup cards.',
      systemAction:
        'Confirms Bluetooth pairing automatically and establishes an initial resting physiological baseline during the first hours at home.',
      clinicianAction:
        'Runs a brief onboarding check confirming the patient or carer knows how to wear, charge, and seek help if needed.',
    },
    {
      stepNumber: '03',
      shortTitle: 'Sense',
      title: 'Passive Home Sensing',
      actor: 'Connected Wearable / IoT',
      patientAction:
        'Goes about normal daily recovery at home while the lightweight wearable captures vitals passively in the background.',
      systemAction:
        'Measures heart rate, SpO₂, respiratory rate, temperature, and movement continuously, buffering locally if connectivity drops.',
      clinicianAction:
        'Gains continuous visibility between scheduled touchpoints without asking frail patients to log readings manually.',
    },
    {
      stepNumber: '04',
      shortTitle: 'Check-In',
      title: 'Daily Symptom Check-In',
      actor: 'Patient & Companion App',
      patientAction:
        'Answers a short, plain-language daily symptom prompt (e.g., breathlessness, fatigue) via large-text app buttons or telephone fallback.',
      systemAction:
        'Links subjective symptom answers with wearable telemetry and sends a calm receipt confirmation to reassure the patient (World Health Organization, 2025).',
      clinicianAction:
        'Avoids routine chase calls to stable patients, freeing nursing time for complex care coordination.',
    },
    {
      stepNumber: '05',
      shortTitle: 'AI Triage',
      title: 'AI Risk Stratification',
      actor: 'CareBridge AI Engine',
      patientAction:
        'Experiences no alarming technical jargon on-screen; stays reassured that data is being reviewed by the NHS team.',
      systemAction:
        'Compares multi-parameter trajectories against personal baselines, flagging subtle deterioration patterns with explainable reasons (World Health Organization, 2025).',
      clinicianAction:
        'Opens a single prioritised caseload queue rather than scanning raw spreadsheets across dozens of patients.',
    },
    {
      stepNumber: '06',
      shortTitle: 'Intervene',
      title: 'Clinician Review & Action',
      actor: 'Virtual Ward Nurse / Doctor',
      patientAction:
        'Receives a timely video consultation, medication update, community nurse visit, or planned hospital review when needed.',
      systemAction:
        'Records clinician review notes, escalation outcomes, and adjusted thresholds straight back into the hospital EPR (Duncan et al., 2022).',
      clinicianAction:
        'Retains full human clinical authority over every escalation—using AI solely as decision support (World Health Organization, 2025).',
    },
    {
      stepNumber: '07',
      shortTitle: 'Discharge',
      title: 'Step-Down & GP Handover',
      actor: 'Multidisciplinary Team & GP',
      patientAction:
        'Transitions safely out of the virtual ward once recovered and returns the reusable sensor kit for sterilisation.',
      systemAction:
        'Generates a structured discharge summary with baseline recovery trends for primary care continuity (Duncan et al., 2022).',
      clinicianAction:
        'Completes formal discharge sign-off and releases the virtual ward bed for the next patient (NHS England, 2026).',
    },
  ] as JourneyStep[],
  keyEvidence: {
    title: 'Key evidence',
    summary:
      'People-centred UX and end-to-end pathway integration are essential for scaling remote monitoring safely (World Health Organization, 2025). Combining automated data capture with hospital record interoperability reduces administrative fragmentation across care transitions (Duncan et al., 2022; NHS England, 2026).',
    citationTag:
      'Sources: Duncan et al. (2022); NHS England (2026); World Health Organization (2025)',
  } as KeyEvidenceItem,
};
