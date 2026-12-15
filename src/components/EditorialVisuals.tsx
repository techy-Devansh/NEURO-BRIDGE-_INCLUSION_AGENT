import { motion } from 'motion/react';

const SETTLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface EvaluationSignalVisualProps {
  lens: 'interview' | 'skill';
}

export function EvaluationSignalVisual({ lens }: EvaluationSignalVisualProps) {
  const isSkillLens = lens === 'skill';

  const metrics = [
    {
      label: 'QA bug-isolation & pattern precision',
      measured: isSkillLens,
      specialistRatio: 0.94,
      pickRatio: 0.52,
      specialistText: 'Exceptional',
      pickText: 'Average',
    },
    {
      label: 'Live group small talk & eye contact',
      measured: !isSkillLens,
      specialistRatio: 0.28,
      pickRatio: 0.92,
      specialistText: 'High friction',
      pickText: 'Very confident',
    },
  ];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3.5">
        <p className="font-mono text-xs font-medium text-slate-600">
          Signal actually weighed by the hiring process
        </p>
        <span
          className={`font-mono text-xs font-medium ${
            isSkillLens ? 'text-[#2563EB]' : 'text-[#B45309]'
          }`}
        >
          {isSkillLens ? 'Active filter: Job skill rubric' : 'Active filter: Interview presence'}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
        {metrics.map((row) => (
          <div
            key={row.label}
            className={`rounded-md border p-4 transition-colors duration-200 ${
              row.measured
                ? 'border-[#0B1220]/25 bg-[#F8FAFC]'
                : 'border-slate-100 bg-white opacity-65'
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-xs font-semibold text-slate-900">{row.label}</p>
              <span className="font-mono text-[11px] text-slate-500">
                {row.measured ? 'Deciding factor' : 'Not weighed'}
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {/* Specialist bar */}
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-800">The Specialist</span>
                  <span className="font-mono text-[11px] text-slate-500">{row.specialistText}</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-xs bg-slate-200">
                  <motion.div
                    initial={false}
                    animate={{ scaleX: row.specialistRatio }}
                    transition={{ duration: 0.35, ease: SETTLE_EASE }}
                    className={`h-full origin-left rounded-xs ${
                      row.measured && isSkillLens ? 'bg-[#2563EB]' : 'bg-slate-500'
                    }`}
                  />
                </div>
              </div>

              {/* Interview Pick bar */}
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-800">The Interview Pick</span>
                  <span className="font-mono text-[11px] text-slate-500">{row.pickText}</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-xs bg-slate-200">
                  <motion.div
                    initial={false}
                    animate={{ scaleX: row.pickRatio }}
                    transition={{ duration: 0.35, ease: SETTLE_EASE }}
                    className={`h-full origin-left rounded-xs ${
                      row.measured && !isSkillLens ? 'bg-[#0B1220]' : 'bg-slate-400'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface GovernancePipelineVisualProps {
  candidateConsented: boolean;
  decisionStatus: 'pending' | 'approved' | 'modified';
}

export function GovernancePipelineVisual({
  candidateConsented,
  decisionStatus,
}: GovernancePipelineVisualProps) {
  const stepStates = [
    { label: '01 · Agent proposes', done: true, paused: false },
    {
      label: '02 · Candidate consents',
      done: candidateConsented,
      paused: !candidateConsented,
    },
    {
      label: '03 · HR approves',
      done: candidateConsented && decisionStatus === 'approved',
      paused: !candidateConsented,
    },
    {
      label: '04 · Audit logged',
      done: true,
      paused: false,
    },
  ];

  const connectorProgress = [
    candidateConsented ? 1 : 0.35,
    candidateConsented && decisionStatus === 'approved' ? 1 : candidateConsented ? 0.5 : 0,
    decisionStatus === 'approved' ? 1 : 0.4,
  ];

  return (
    <div className="rounded-lg border border-[#1E2C47] bg-[#0B1220] px-5 py-5 text-white sm:px-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs text-[#FBBF24]">Live governance flow</p>
        <p className="text-xs text-slate-400">
          {!candidateConsented
            ? 'Gate paused at Step 2 — HR approval blocked until consent is restored'
            : decisionStatus === 'approved'
              ? 'All 4 gates completed — action logged and reversible'
              : decisionStatus === 'modified'
                ? 'Modification drafted — returning to Step 2 for candidate review'
                : 'Awaiting Step 3 — HR one-click approval in Joule'}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-7 sm:items-center sm:gap-0">
        {stepStates.map((node, index) => (
          <div key={node.label} className="contents">
            <div className="flex items-center gap-3 sm:col-span-1 sm:flex-col sm:items-start sm:gap-1.5">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[11px] transition-colors duration-200 ${
                    node.paused
                      ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                      : node.done
                        ? 'border-[#F59E0B] bg-[#F59E0B] text-slate-950 font-semibold'
                        : 'border-slate-600 bg-[#131D31] text-slate-400'
                  }`}
                >
                  {index + 1}
                </span>
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap ${
                  node.paused
                    ? 'text-amber-300'
                    : node.done
                      ? 'text-white'
                      : 'text-slate-400'
                }`}
              >
                {node.label}
              </span>
            </div>

            {index < stepStates.length - 1 && (
              <div className="hidden px-2 sm:col-span-1 sm:block" aria-hidden="true">
                <div className="h-0.5 w-full overflow-hidden rounded-full bg-[#1E2C47]">
                  <motion.div
                    initial={false}
                    animate={{ scaleX: connectorProgress[index] }}
                    transition={{ duration: 0.35, ease: SETTLE_EASE }}
                    className={`h-full origin-left ${
                      !candidateConsented && index >= 1 ? 'bg-amber-400/50' : 'bg-[#F59E0B]'
                    }`}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

interface SapArchitectureDiagramProps {
  onInspectAgent: (agentId: string) => void;
}

export function SapArchitectureDiagram({ onInspectAgent }: SapArchitectureDiagramProps) {
  const nodes = [
    { id: 'bias-audit', label: 'Bias Audit', target: 'Job Requisition' },
    { id: 'interview', label: 'Interview', target: 'Recruiting' },
    { id: 'sensory-setup', label: 'Sensory Setup', target: 'Employee Central' },
    { id: 'manager-coach', label: 'Manager Coach', target: 'Joule Copilot' },
    { id: 'retention', label: 'Retention', target: 'Analytics Cloud' },
  ];

  return (
    <div className="rounded-lg border border-[#1E2C47] bg-[#0B1220] p-6 text-white sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1E2C47] pb-4">
        <div>
          <p className="font-mono text-xs text-[#FBBF24]">System Architecture Blueprint</p>
          <p className="mt-1 text-sm text-slate-300">
            How SAP Joule, NeuroBridge Agents on SAP BTP, and SuccessFactors connect under human
            oversight.
          </p>
        </div>
        <span className="font-mono text-xs text-slate-400">Consent &amp; Audit Gate Enforced</span>
      </div>

      {/* 3-Tier Clean Architectural Flow */}
      <div className="mt-6 space-y-4">
        {/* Tier 1: Entry */}
        <div className="rounded-md border border-[#2A3C5E] bg-[#131D31] px-4 py-3 text-center">
          <p className="font-mono text-[11px] text-[#93C5FD]">Conversational &amp; Approval Layer</p>
          <p className="mt-0.5 text-sm font-semibold text-white">
            SAP Joule Copilot — Candidate Consent &amp; 1-Click HR Decision Cards
          </p>
        </div>

        {/* Vertical architectural connector */}
        <div className="flex justify-center" aria-hidden="true">
          <div className="h-5 w-px bg-[#334668]" />
        </div>

        {/* Tier 2: 5 Agents on SAP BTP */}
        <div className="rounded-md border border-[#253655] bg-[#0F172A] p-4">
          <p className="mb-3 text-center font-mono text-[11px] text-[#FBBF24]">
            NeuroBridge Multi-Agent Layer · SAP BTP
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
            {nodes.map((node, i) => (
              <motion.button
                key={node.id}
                type="button"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.04, ease: SETTLE_EASE }}
                onClick={() => onInspectAgent(node.id)}
                className="flex flex-col items-start rounded-md border border-[#253655] bg-[#131D31] p-3 text-left transition-colors duration-150 hover:border-[#F59E0B] cursor-pointer"
              >
                <span className="font-mono text-[10px] text-slate-400">0{i + 1}</span>
                <span className="mt-1 text-xs font-semibold text-white">{node.label}</span>
                <span className="mt-1 text-[11px] text-slate-400">{node.target}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Vertical architectural connector */}
        <div className="flex justify-center" aria-hidden="true">
          <div className="h-5 w-px bg-[#334668]" />
        </div>

        {/* Tier 3: Enterprise Systems of Record */}
        <div className="grid grid-cols-1 gap-2.5 text-center sm:grid-cols-3">
          <div className="rounded-md border border-[#1E2C47] bg-[#131D31]/70 px-3 py-2.5">
            <p className="text-xs font-semibold text-slate-100">SAP SuccessFactors</p>
            <p className="mt-0.5 text-[11px] text-slate-400">Recruiting &amp; Employee Central</p>
          </div>
          <div className="rounded-md border border-[#1E2C47] bg-[#131D31]/70 px-3 py-2.5">
            <p className="text-xs font-semibold text-slate-100">Talent Intelligence Hub</p>
            <p className="mt-0.5 text-[11px] text-slate-400">Skill-first role profiles</p>
          </div>
          <div className="rounded-md border border-[#1E2C47] bg-[#131D31]/70 px-3 py-2.5">
            <p className="text-xs font-semibold text-slate-100">SAP Analytics Cloud</p>
            <p className="mt-0.5 text-[11px] text-slate-400">Reversible audit &amp; bias review</p>
          </div>
        </div>
      </div>
    </div>
  );
}
