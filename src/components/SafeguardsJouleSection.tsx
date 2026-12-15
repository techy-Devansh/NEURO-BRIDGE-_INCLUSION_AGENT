import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, RotateCcw, SlidersHorizontal, ShieldCheck } from 'lucide-react';
import { GovernancePipelineVisual } from './EditorialVisuals';

interface AuditEntry {
  id: string;
  time: string;
  actor: string;
  action: string;
  detail: string;
}

const DESK_OPTIONS = [
  'Quiet-zone desk (Zone B)',
  'Corner acoustic pod (Zone A)',
  'Hybrid remote + quiet desk',
];

const INITIAL_AUDIT_LOG: AuditEntry[] = [
  {
    id: 'log-1',
    time: '09:14',
    actor: 'Sensory Setup Agent',
    action: 'Proposed adjustment',
    detail: 'Suggested quiet-zone desk, screen filter, and written task briefs.',
  },
  {
    id: 'log-2',
    time: '09:22',
    actor: 'Candidate',
    action: 'Consent recorded',
    detail: 'Reviewed suggestion in plain language and consented to share with HR.',
  },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function SafeguardsJouleSection() {
  const [candidateConsented, setCandidateConsented] = useState(true);
  const [decisionStatus, setDecisionStatus] = useState<'pending' | 'approved' | 'modified'>('pending');
  const [isModifying, setIsModifying] = useState(false);

  const [deskZone, setDeskZone] = useState(DESK_OPTIONS[0]);
  const [includeScreenFilter, setIncludeScreenFilter] = useState(true);
  const [includeWrittenBriefs, setIncludeWrittenBriefs] = useState(true);

  const [auditLog, setAuditLog] = useState<AuditEntry[]>(INITIAL_AUDIT_LOG);

  const formatNow = () => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  };

  const buildSuggestionSummary = () => {
    const parts: string[] = [deskZone.toLowerCase()];
    if (includeScreenFilter) parts.push('screen filter');
    if (includeWrittenBriefs) parts.push('written task briefs');

    if (parts.length === 1) {
      return `${parts[0].charAt(0).toUpperCase()}${parts[0].slice(1)}.`;
    }
    const last = parts.pop();
    const joined = `${parts.join(', ')} and ${last}`;
    return `${joined.charAt(0).toUpperCase()}${joined.slice(1)}.`;
  };

  const handleToggleConsent = () => {
    const next = !candidateConsented;
    setCandidateConsented(next);
    if (!next && decisionStatus === 'approved') {
      setDecisionStatus('pending');
    }
    setAuditLog((prev) => [
      {
        id: `log-${Date.now()}`,
        time: formatNow(),
        actor: 'Candidate',
        action: next ? 'Consent granted' : 'Consent withdrawn',
        detail: next
          ? 'Re-authorized sharing of sensory setup preferences with HR.'
          : 'Withdrew consent. Recommendation paused and withheld from HR execution.',
      },
      ...prev,
    ]);
  };

  const handleApprove = () => {
    if (!candidateConsented) return;
    setIsModifying(false);
    setDecisionStatus('approved');
    setAuditLog((prev) => [
      {
        id: `log-${Date.now()}`,
        time: formatNow(),
        actor: 'HR Manager (via Joule)',
        action: 'Approved (1-click)',
        detail: `Confirmed: ${buildSuggestionSummary()} Logged to Employee Central.`,
      },
      ...prev,
    ]);
  };

  const handleSaveModification = (e: React.FormEvent) => {
    e.preventDefault();
    setIsModifying(false);
    setDecisionStatus('modified');
    setAuditLog((prev) => [
      {
        id: `log-${Date.now()}`,
        time: formatNow(),
        actor: 'HR Manager (via Joule)',
        action: 'Modified proposal',
        detail: `Updated to: ${buildSuggestionSummary()} Sent back for candidate review.`,
      },
      ...prev,
    ]);
  };

  const handleReverseDecision = () => {
    setDecisionStatus('pending');
    setIsModifying(false);
    setAuditLog((prev) => [
      {
        id: `log-${Date.now()}`,
        time: formatNow(),
        actor: 'HR Manager (via Joule)',
        action: 'Decision reversed',
        detail: 'Returned accommodation request to pending review. Full audit trail preserved.',
      },
      ...prev,
    ]);
  };

  const steps = [
    {
      num: 'Step 1',
      title: 'Agent proposes',
      example: '“Move the candidate’s desk to quiet zone B.”',
      complete: true,
    },
    {
      num: 'Step 2',
      title: 'Candidate consents',
      example: 'He reviews and consents to each change about himself.',
      complete: candidateConsented,
    },
    {
      num: 'Step 3',
      title: 'HR approves (1-click)',
      example: 'One-click approval card inside SAP Joule.',
      complete: candidateConsented && decisionStatus === 'approved',
    },
    {
      num: 'Step 4',
      title: 'Logged & auditable',
      example: 'Decision log with role-based access and an audit trail.',
      complete: auditLog.length > 0,
    },
  ];

  return (
    <section
      id="safeguards"
      className="min-h-[calc(100vh-14rem)] bg-[#F8FAFC] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
            Fig. 06 — Safeguards
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-slate-950 sm:text-4xl">
            AI suggests. People decide.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            AI suggests a change. The candidate consents and HR makes the final decision. Try the
            interactive Joule approval flow below to test consent, modification, and reversibility.
          </p>
        </div>

        {/* Live Animated Governance Pipeline Diagram */}
        <div className="mt-8">
          <GovernancePipelineVisual
            candidateConsented={candidateConsented}
            decisionStatus={decisionStatus}
          />
        </div>

        {/* 4-Step Governance Sequence */}
        <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.num}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[#2563EB]">{step.num}</span>
                  <span
                    className={`text-xs font-medium ${
                      step.complete ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  >
                    {step.complete ? 'Active' : 'Awaiting'}
                  </span>
                </div>
                <h2 className="mt-2 text-base font-semibold text-slate-950">{step.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.example}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* Interactive Mock Joule Card + Live Audit Trail */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left 7 Cols: Mock Joule Approval Card */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#0B1220]/20 bg-white p-5 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <p className="font-mono text-xs text-slate-500">
                    What the HR manager sees in SAP Joule
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-slate-950">
                    NeuroBridge · Accommodation request
                  </h2>
                </div>

                {/* Explicit status text (never color alone) */}
                <span
                  className={`text-xs font-semibold ${
                    !candidateConsented
                      ? 'text-amber-800'
                      : decisionStatus === 'approved'
                        ? 'text-emerald-800'
                        : decisionStatus === 'modified'
                          ? 'text-[#2563EB]'
                          : 'text-slate-600'
                  }`}
                >
                  {!candidateConsented
                    ? 'Paused — Candidate withdrew consent'
                    : decisionStatus === 'approved'
                      ? 'Approved & logged'
                      : decisionStatus === 'modified'
                        ? 'Modified — Pending candidate check'
                        : 'Ready for HR decision'}
                </span>
              </div>

              {/* Candidate Consent Control */}
              <div className="mt-5 flex flex-col justify-between gap-3 rounded-md bg-slate-50 px-4 py-3 text-xs sm:flex-row sm:items-center">
                <div className="flex items-center gap-2 text-slate-700">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span>
                    Candidate consent:{' '}
                    <strong className="font-semibold text-slate-950">
                      {candidateConsented ? 'Consented' : 'Withdrawn'}
                    </strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleToggleConsent}
                  className="self-start font-medium text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8] whitespace-nowrap sm:self-auto cursor-pointer"
                >
                  {candidateConsented ? 'Simulate withdrawing consent' : 'Restore candidate consent'}
                </button>
              </div>

              {/* Suggestion Body */}
              <div className="mt-6">
                <p className="font-mono text-xs text-slate-500">Suggestion</p>
                <p className="mt-1.5 font-serif text-xl leading-snug text-slate-950">
                  {buildSuggestionSummary()}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  <span className="font-semibold text-slate-800">Plain-language reason: </span>
                  Candidate opted into low-stimulus workspace adjustments to reduce auditory and
                  lighting overload during QA code reviews. Only approved accommodation parameters
                  are shared with HR.
                </p>
              </div>

              {/* Inline Modify Form */}
              <AnimatePresence initial={false}>
                {isModifying && (
                  <motion.form
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: EASE }}
                    onSubmit={handleSaveModification}
                    className="mt-6 space-y-4 border-t border-slate-200 pt-5"
                  >
                    <div>
                      <label
                        htmlFor="desk-zone-select"
                        className="block text-xs font-semibold text-slate-800"
                      >
                        Workspace assignment
                      </label>
                      <select
                        id="desk-zone-select"
                        value={deskZone}
                        onChange={(e) => setDeskZone(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                      >
                        {DESK_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-wrap gap-6 text-sm text-slate-700">
                      <label className="inline-flex min-h-[40px] items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={includeScreenFilter}
                          onChange={(e) => setIncludeScreenFilter(e.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 text-[#2563EB]"
                        />
                        <span>Screen glare filter</span>
                      </label>
                      <label className="inline-flex min-h-[40px] items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={includeWrittenBriefs}
                          onChange={(e) => setIncludeWrittenBriefs(e.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 text-[#2563EB]"
                        />
                        <span>Written task briefs</span>
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="submit"
                        className="inline-flex min-h-[44px] items-center rounded-md bg-[#0B1220] px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                      >
                        Save adjustment
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsModifying(false)}
                        className="inline-flex min-h-[44px] items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Primary Card Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
                <button
                  type="button"
                  disabled={!candidateConsented || decisionStatus === 'approved'}
                  onClick={handleApprove}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 cursor-pointer"
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>{decisionStatus === 'approved' ? 'Approved' : 'Approve'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsModifying((prev) => !prev)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-slate-50 cursor-pointer"
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  <span>Modify</span>
                </button>

                {decisionStatus !== 'pending' && (
                  <button
                    type="button"
                    onClick={handleReverseDecision}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-950 whitespace-nowrap sm:ml-auto cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reverse decision</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Live Auditable Decision Log with Gentle Row Insertion */}
          <div className="flex flex-col rounded-lg border border-[#1E2C47] bg-[#0B1220] p-6 text-white lg:col-span-5">
            <div className="border-b border-[#22304A] pb-4">
              <p className="font-mono text-xs text-[#FBBF24]">Role-based access &amp; audit trail</p>
              <h2 className="mt-1 text-base font-semibold text-white">Decision log</h2>
            </div>

            <ol className="mt-4 max-h-[320px] divide-y divide-[#1E2C47] overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {auditLog.map((entry) => (
                  <motion.li
                    key={entry.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="py-3.5 first:pt-1"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-white">{entry.actor}</span>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {entry.time}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#FBBF24]">{entry.action}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{entry.detail}</p>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>
          </div>
        </div>

        {/* Three Safeguard Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-10 md:grid-cols-3">
          <div>
            <h2 className="text-base font-semibold text-slate-950">Consent-first</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Share only the data needed for support, with the candidate&apos;s consent. He can
              withdraw consent at any time.
            </p>
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-950">Transparent</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Each card explains the reason for its suggestion in plain language before any human
              approves it.
            </p>
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-950">Reversible</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Actions are logged and reversible; HR can review patterns for bias in SAP Analytics
              Cloud.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
