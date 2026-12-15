import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, RefreshCw } from 'lucide-react';
import {
  LIVE_MESSAGE_PRESETS,
  REAL_WORLD_SCENARIOS,
} from '../data/neurobridgeData';

const CROSSFADE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RealWorldResponsesSectionProps {
  onOpenAgent: (agentId: string) => void;
}

interface AnalyzedResponse {
  agentId: string;
  agentName: string;
  sapTouchpoint: string;
  detectedIssues: string[];
  rewrittenOutput: string;
  safeguardNote: string;
}

function analyzeWorkplacePrompt(input: string): AnalyzedResponse {
  const lower = input.toLowerCase();

  if (
    lower.includes('chaos') ||
    lower.includes('rockstar') ||
    lower.includes('fast-paced') ||
    lower.includes('brainstorm') ||
    lower.includes('culture fit') ||
    lower.includes('job') ||
    lower.includes('hiring')
  ) {
    return {
      agentId: 'bias-audit',
      agentName: 'Bias Audit Agent',
      sapTouchpoint: 'SuccessFactors Job Requisition + BTP Document AI',
      detectedIssues: [
        'Social/energy buzzwords (“rockstar”, “chaos”, “spontaneous”) can screen out strong technical specialists.',
        'Missing concrete, testable role deliverables and communication format.',
      ],
      rewrittenOutput:
        '“Analyze automated test suites, document reproducible defects in writing, and collaborate through structured sprint agendas with predictable delivery milestones.”',
      safeguardNote:
        'Suggested to recruiter for side-by-side review; published only after human sign-off.',
    };
  }

  if (
    lower.includes('desk') ||
    lower.includes('open floor') ||
    lower.includes('office') ||
    lower.includes('noisy') ||
    lower.includes('light') ||
    lower.includes('swing by') ||
    lower.includes('drop by')
  ) {
    return {
      agentId: 'sensory-setup',
      agentName: 'Sensory Setup Agent',
      sapTouchpoint: 'Employee Central + Joule Calendar Assist',
      detectedIssues: [
        'Unscheduled in-person drop-in disrupts deep focus and increases sensory friction.',
        'Open-floor meeting area introduces high ambient noise without an agenda.',
      ],
      rewrittenOutput:
        '“Written sprint notes shared by 1:30 PM. Optional 15-minute check-in at 2:30 PM in Quiet Room B (or async comments in ticket #412 if preferred).”',
      safeguardNote:
        'Respects candidate-consented sensory preferences; manager confirms before sending.',
    };
  }

  if (
    lower.includes('interview') ||
    lower.includes('panel') ||
    lower.includes('group') ||
    lower.includes('eye contact') ||
    lower.includes('whiteboard')
  ) {
    return {
      agentId: 'interview',
      agentName: 'Interview Agent',
      sapTouchpoint: 'SuccessFactors Recruiting + Joule',
      detectedIssues: [
        'Unscripted live group evaluation measures social speed rather than job competence.',
        'No written criteria or self-paced technical work sample offered.',
      ],
      rewrittenOutput:
        '“Complete a self-paced 90-minute QA debugging brief with written acceptance tests; optional 1-on-1 written Q&A follow-up with the engineering lead.”',
      safeguardNote:
        'Candidate chooses their preferred format; hiring team grades against a standardized skill rubric.',
    };
  }

  return {
    agentId: 'manager-coach',
    agentName: 'Manager Coach Agent',
    sapTouchpoint: 'Joule Copilot inside SuccessFactors',
    detectedIssues: [
      'Open-ended timing (“whenever you get a second”, “later”) creates hidden urgency and ambiguity.',
      'Exact scope, target file/section, and response format are not specified.',
    ],
    rewrittenOutput:
      '“Review lines 40–80 of the checkout test suite for timeout edge cases, and reply in this thread with your findings by 3:00 PM today.”',
    safeguardNote:
      'Drafted inside Joule for manager review—clarifying expectations without altering authority.',
  };
}

export function RealWorldResponsesSection({ onOpenAgent }: RealWorldResponsesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(REAL_WORLD_SCENARIOS[0].id);
  const [draftInput, setDraftInput] = useState<string>(LIVE_MESSAGE_PRESETS[0].text);
  const [liveResult, setLiveResult] = useState<AnalyzedResponse>(() =>
    analyzeWorkplacePrompt(LIVE_MESSAGE_PRESETS[0].text)
  );
  const [hasCustomRun, setHasCustomRun] = useState<boolean>(false);

  const activeScenario =
    REAL_WORLD_SCENARIOS.find((s) => s.id === selectedId) ?? REAL_WORLD_SCENARIOS[0];

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftInput.trim();
    if (!trimmed) return;
    setLiveResult(analyzeWorkplacePrompt(trimmed));
    setHasCustomRun(true);
  };

  const handleSelectPreset = (text: string) => {
    setDraftInput(text);
    setLiveResult(analyzeWorkplacePrompt(text));
    setHasCustomRun(true);
  };

  return (
    <section
      id="real-world"
      className="min-h-[calc(100vh-14rem)] bg-[#0B1220] py-12 text-white sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#FBBF24]">
              Real-World Problem Response Lab
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl">
              How NeuroBridge responds when real workplace barriers hit.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Select an everyday barrier faced by neurodivergent talent across hiring and daily work
              to inspect the exact safeguard-backed response—or test your own workplace message
              below.
            </p>
          </div>
        </div>

        {/* Scenario Selector Tabs — Horizontally scrollable on small phones, crisp wrap on desktop */}
        <div
          role="tablist"
          aria-label="Real-world workplace scenarios"
          className="mt-9 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {REAL_WORLD_SCENARIOS.map((scenario) => {
            const isActive = scenario.id === activeScenario.id;
            return (
              <button
                key={scenario.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(scenario.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'border-[#F59E0B] bg-[#F59E0B] text-slate-950 font-semibold'
                    : 'border-[#253655] bg-[#131D31] text-slate-200 hover:border-slate-400 hover:text-white'
                }`}
              >
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-slate-900' : 'text-slate-400'
                  }`}
                >
                  {scenario.index}
                </span>
                <span>{scenario.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Real-World Problem -> NeuroBridge Response Split */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeScenario.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: CROSSFADE_EASE }}
            role="tabpanel"
            aria-label={activeScenario.problemTitle}
            className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
          {/* Left: The Real-World Problem */}
          <div className="flex flex-col justify-between rounded-lg border border-[#253655] bg-[#131D31] p-6 sm:p-7 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-400">
                <span className="font-mono font-medium text-[#FBBF24]">
                  {activeScenario.stage}
                </span>
                <span aria-hidden="true">·</span>
                <span>Real-world barrier</span>
              </div>

              <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-white">
                {activeScenario.problemTitle}
              </h3>

              <div className="mt-5 rounded-md border border-[#263858] bg-[#0B1220] p-4">
                <p className="font-mono text-xs text-slate-400">What happens today</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {activeScenario.realWorldTrigger}
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {activeScenario.whyItFails}
              </p>

              <div className="mt-5 border-t border-[#22304A] pt-4">
                <p className="font-mono text-xs text-slate-400">Barriers flagged</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {activeScenario.flaggedBarriers.map((barrier) => (
                    <li key={barrier} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]"
                      />
                      <span>{barrier}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-[#22304A] pt-4">
              <p className="font-mono text-xs text-slate-400">
                {activeScenario.measurableShift.beforeLabel}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-200">
                {activeScenario.measurableShift.beforeValue}
              </p>
            </div>
          </div>

          {/* Right: NeuroBridge AI Structured Response */}
          <div className="flex flex-col justify-between rounded-lg border border-[#3B82F6]/45 bg-[#101B33] p-6 sm:p-7 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-[#93C5FD]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono font-medium">NeuroBridge Response</span>
                </div>
                <span className="font-mono text-slate-400">{activeScenario.agentName}</span>
              </div>

              <p className="mt-4 font-serif text-xl leading-relaxed text-white sm:text-2xl">
                {activeScenario.neuroBridgeResponse}
              </p>

              <dl className="mt-6 space-y-4 border-t border-[#223557] pt-5 text-sm">
                <div>
                  <dt className="font-mono text-xs text-slate-400">Human safeguard &amp; consent</dt>
                  <dd className="mt-1 text-slate-200">{activeScenario.consentAndApproval}</dd>
                </div>
                <div className="border-t border-[#223557] pt-4">
                  <dt className="font-mono text-xs text-slate-400">SAP integration point</dt>
                  <dd className="mt-1 text-slate-200">{activeScenario.sapTouchpoint}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#223557] pt-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs text-[#FBBF24]">
                  {activeScenario.measurableShift.afterLabel}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {activeScenario.measurableShift.afterValue}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenAgent(activeScenario.agentId)}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#FBBF24] hover:text-[#FDE68A] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Inspect {activeScenario.agentName}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          </motion.div>
        </AnimatePresence>

        {/* Live Interactive Workplace Message Responder */}
        <div className="mt-10 rounded-lg border border-[#253655] bg-[#131D31] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#22304A] pb-5 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-xs text-[#FBBF24]">Interactive Response Tester</p>
              <h3 className="mt-1 font-serif text-xl font-medium text-white sm:text-2xl">
                Test a real-world message or job ad line
              </h3>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-2">
              {LIVE_MESSAGE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleSelectPreset(preset.text)}
                  className="min-h-[36px] rounded-md border border-[#2C3E60] bg-[#0B1220] px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors duration-150 hover:border-[#F59E0B] hover:text-white cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Input Form */}
            <form onSubmit={handleAnalyze} className="flex flex-col justify-between lg:col-span-5">
              <div>
                <label
                  htmlFor="real-world-message-input"
                  className="block font-mono text-xs text-slate-300"
                >
                  Original workplace message, invite, or job ad phrase
                </label>
                <textarea
                  id="real-world-message-input"
                  rows={4}
                  value={draftInput}
                  onChange={(e) => setDraftInput(e.target.value)}
                  placeholder="Paste a vague task request, open-office invite, or job ad sentence..."
                  className="mt-2 w-full rounded-md border border-[#2D4063] bg-[#0B1220] p-3.5 text-sm leading-relaxed text-white placeholder:text-slate-500 focus:border-[#F59E0B] focus:outline-none"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap transition-colors duration-150 hover:bg-[#FBBF24] cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>Generate NeuroBridge response</span>
                </button>
              </div>
            </form>

            {/* Structured Live Response Output */}
            <div
              aria-live="polite"
              className="flex flex-col justify-between rounded-md border border-[#263858] bg-[#0B1220] p-5 sm:p-6 lg:col-span-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2C47] pb-3 text-xs">
                  <span className="font-mono font-medium text-[#FBBF24]">
                    Routed to {liveResult.agentName}
                  </span>
                  <span className="text-slate-400">
                    {hasCustomRun ? 'Updated response' : 'Example response'} ·{' '}
                    {liveResult.sapTouchpoint}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="font-mono text-xs text-slate-400">Suggested clear rewrite</p>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={liveResult.rewrittenOutput}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: CROSSFADE_EASE }}
                      className="mt-1.5 font-serif text-lg leading-relaxed text-white sm:text-xl"
                    >
                      {liveResult.rewrittenOutput}
                    </motion.p>
                  </AnimatePresence>
                </div>

                <div className="mt-4 border-t border-[#1E2C47] pt-3.5">
                  <p className="font-mono text-xs text-slate-400">Why this matters</p>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-300">
                    {liveResult.detectedIssues.map((issue) => (
                      <li key={issue} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#38BDF8]"
                        />
                        <span>{issue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-4 border-t border-[#1E2C47] pt-3 text-xs text-slate-400">
                <strong className="font-semibold text-slate-200">Human control: </strong>
                {liveResult.safeguardNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
