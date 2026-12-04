import { FormEvent, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

interface DemoFormState {
  fullName: string;
  email: string;
  organisation: string;
  role: string;
  pathway: string;
  notes: string;
}

const INITIAL_FORM: DemoFormState = {
  fullName: '',
  email: '',
  organisation: '',
  role: 'Virtual Ward Lead / Nurse',
  pathway: 'Respiratory / COPD',
  notes: '',
};

/**
 * Interactive "Request a Demo" form.
 * Validates inputs locally and confirms submission in-page without transmitting data externally.
 */
export function DemoRequestSection() {
  const [form, setForm] = useState<DemoFormState>(INITIAL_FORM);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<DemoFormState | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!form.fullName.trim() || !form.organisation.trim()) {
      setErrorMessage('Please enter both your full name and NHS Trust or organisation.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      setErrorMessage('Please enter a valid work or university email address.');
      return;
    }

    setSubmittedRecord({ ...form });
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrorMessage(null);
    setSubmittedRecord(null);
  };

  return (
    <section
      id="demo-request"
      className="no-print py-16 lg:py-20 bg-white border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Framing Copy */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F766E] mb-2">
              Prototype Evaluation <span aria-hidden="true">·</span> Clinical Sandbox
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance] mb-4">
              Request a CareBridge Demo
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
              Designed for NHS virtual ward leads, clinical informatics teams, and digital health
              commissioners exploring Stage 4 remote patient monitoring workflows.
            </p>

            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-5 space-y-2 text-xs text-[#475569]">
              <p className="font-semibold text-[#0B1F3A]">Academic Prototype Notice</p>
              <p className="leading-relaxed">
                This demonstration form performs client-side validation only and does not transmit
                or store personal data on any external server.
              </p>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7">
            {submittedRecord ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#F0FDFA] border border-[#0D9488]/40 rounded-lg p-8 space-y-4"
              >
                <div className="flex items-center gap-2.5 text-[#0F766E]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-[#0B1F3A]">
                    Demo Request Recorded Locally (No Data Transmitted)
                  </h3>
                </div>

                <p className="text-sm text-[#334155] leading-relaxed">
                  Thank you, <strong>{submittedRecord.fullName}</strong>. Your simulated enquiry for{' '}
                  <strong>{submittedRecord.organisation}</strong> ({submittedRecord.pathway}{' '}
                  pathway) has been validated successfully in this browser session.
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#0D9488]/20 text-xs">
                  <div>
                    <dt className="text-[#475569]">Role</dt>
                    <dd className="font-semibold text-[#0B1F3A] mt-0.5">{submittedRecord.role}</dd>
                  </div>
                  <div>
                    <dt className="text-[#475569]">Email Checked</dt>
                    <dd className="font-mono text-[#0B1F3A] mt-0.5">{submittedRecord.email}</dd>
                  </div>
                </dl>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 text-xs font-semibold text-[#0B1F3A] bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-md cursor-pointer transition-colors"
                  >
                    Reset Demo Form
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg p-6 lg:p-8 space-y-5"
              >
                {errorMessage && (
                  <div
                    role="alert"
                    className="p-3.5 text-xs font-medium text-[#92400E] bg-[#FEF3C7] border border-[#F59E0B]/50 rounded-md"
                  >
                    {errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g., Dr Hannah Patel"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md focus:outline-2 focus:outline-[#0F766E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-email"
                      className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                    >
                      Work Email *
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="e.g., h.patel@nhs.net"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md focus:outline-2 focus:outline-[#0F766E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="demo-org"
                      className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                    >
                      NHS Trust / Organisation *
                    </label>
                    <input
                      id="demo-org"
                      type="text"
                      required
                      value={form.organisation}
                      onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                      placeholder="e.g., Mid-Trent NHS Foundation Trust"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md focus:outline-2 focus:outline-[#0F766E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-role"
                      className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                    >
                      Clinical or Operational Role
                    </label>
                    <select
                      id="demo-role"
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md focus:outline-2 focus:outline-[#0F766E]"
                    >
                      <option>Virtual Ward Lead / Nurse</option>
                      <option>Consultant / Medical Director</option>
                      <option>Chief Clinical Information Officer (CCIO)</option>
                      <option>ICB Digital Transformation Lead</option>
                      <option>Academic Assessor / Researcher</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="demo-pathway"
                    className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                  >
                    Primary Virtual Ward Pathway
                  </label>
                  <select
                    id="demo-pathway"
                    value={form.pathway}
                    onChange={(e) => setForm({ ...form, pathway: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md focus:outline-2 focus:outline-[#0F766E]"
                  >
                    <option>Respiratory / COPD</option>
                    <option>Acute Frailty &amp; Step-Down</option>
                    <option>Heart Failure Remote Monitoring</option>
                    <option>Post-Operative Recovery</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-notes"
                    className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                  >
                    Workflow Priorities (Optional)
                  </label>
                  <textarea
                    id="demo-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share current EPR platform or triage priorities..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md focus:outline-2 focus:outline-[#0F766E]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-[#475569]">
                    Simulated client-side form · Zero external submission
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#16335B] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Request Demo Walkthrough</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
