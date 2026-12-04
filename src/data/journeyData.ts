import { JourneyStep, KeyEvidenceItem } from '../types/carebridge';

/**
 * Section 4: How It Works
 * Five-step visual patient and clinician journey.
 */
export const JOURNEY_DATA = {
  sectionNumber: '04',
  title: 'How It Works',
  subtitle:
    'A coordinated five-step clinical pathway linking home monitoring directly to virtual ward triage.',
  intro:
    'Effective remote patient monitoring depends as much on service design and human clarity as on sensor accuracy (World Health Organization, 2025b). The pathway below illustrates how patients, CareBridge automation, and NHS multidisciplinary teams interact from initial ward enrollment through safe clinical intervention.',
  steps: [
    {
      stepNumber: '01',
      title: 'Virtual Ward Enrollment',
      actor: 'Hospital / Community Clinician',
      patientAction:
        'Consents to home-based care instead of an extended inpatient stay or emergency admission (NHS England, 2026a, 2026b).',
      systemAction:
        'Creates a CareBridge patient profile via EPR integration and assigns pathway-specific vital thresholds (e.g., respiratory or frailty protocol).',
      clinicianAction:
        'Confirms clinical suitability, home safety, and carer support requirements before discharge or community referral.',
    },
    {
      stepNumber: '02',
      title: 'Monitoring Kit & Onboarding',
      actor: 'Patient, Carer & Support Staff',
      patientAction:
        'Receives a pre-paired CareBridge monitoring kit (wearable sensor + optional pre-configured tablet) with plain-language visual setup cards.',
      systemAction:
        'Verifies live Bluetooth pairing and captures an initial resting physiological baseline automatically during the first 2 hours.',
      clinicianAction:
        'Completes a brief 10-minute onboarding check—in person on the ward or via video—confirming the patient knows how to charge and wear the device.',
    },
    {
      stepNumber: '03',
      title: 'Readings & Symptom Check-In',
      actor: 'Patient & Passive Wearable',
      patientAction:
        'Wears the sensor continuously at home and answers a 60-second daily symptom questionnaire in the companion app.',
      systemAction:
        'Streams heart rate, SpO₂, respiratory rate, temperature, and movement trends securely to the cloud, buffering offline if Wi-Fi drops.',
      clinicianAction:
        'Avoids routine manual phone calls to stable patients, reclaiming nursing time for complex care coordination [CITATION NEEDED].',
    },
    {
      stepNumber: '04',
      title: 'AI Risk Stratification',
      actor: 'CareBridge AI Triage Layer',
      patientAction:
        'Sees calm confirmation in the companion app that daily monitoring data has been received by the virtual ward team.',
      systemAction:
        'Analyses multi-parameter trajectories against personal baselines; categorises stable patients as routine and elevates early deterioration patterns.',
      clinicianAction:
        'Views a single prioritised caseload queue rather than raw time-series spreadsheets across dozens of patients [CITATION NEEDED].',
    },
    {
      stepNumber: '05',
      title: 'Review & Timely Intervention',
      actor: 'Virtual Ward Clinician',
      patientAction:
        'Receives a prompt video consultation, medication adjustment, community nurse visit, or planned hospital assessment if needed.',
      systemAction:
        'Logs clinician review notes, intervention outcomes, and updated monitoring thresholds back into the hospital Electronic Patient Record.',
      clinicianAction:
        'Maintains full clinical authority over escalation decisions, supported by transparent physiological trend graphs rather than automated mandates (World Health Organization, 2025b).',
    },
  ] as JourneyStep[],
  keyEvidence: {
    title: 'Key Evidence & Research Summary',
    summary:
      'Digital transformation guidance emphasises that workflow redesign—not hardware deployment alone—determines whether remote monitoring reduces staff burden (Krasuska et al., 2022; World Health Organization, 2025b). Providing pre-paired kits and clear onboarding directly supports sustainable patient engagement across NHS virtual wards (NHS England, 2026a, 2026b).',
    citationTag:
      'Sources: Krasuska et al. (2022); NHS England (2026a, 2026b); World Health Organization (2025b); [CITATION NEEDED]',
  } as KeyEvidenceItem,
};
