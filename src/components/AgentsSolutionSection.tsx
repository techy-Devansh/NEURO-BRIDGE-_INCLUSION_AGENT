import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { FIVE_AGENTS } from '../data/neurobridgeData';

interface AgentsSolutionSectionProps {
  activeAgentId: string;
  onSelectAgent: (id: string) => void;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AgentsSolutionSection({
  activeAgentId,
  onSelectAgent,
}: AgentsSolutionSectionProps) {
  const [comparisonView, setComparisonView] = useState<'before' | 'after'>('after');
  const [coachQuickView, setCoachQuickView] = useState<'before' | 'after'>('before');

  const activeIndex = Math.max(
    0,
    FIVE_AGENTS.findIndex((a) => a.id === activeAgentId)
  );
  const activeAgent = FIVE_AGENTS[activeIndex] ?? FIVE_AGENTS[0];

  return (
    <section id="solution" className="min-h-[calc(100vh-14rem)] bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
            Fig. 05 — The Solution
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-slate-950 sm:text-4xl">
            Five agents across the work journey.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            MVP: demo one skills-first hiring and consented adjustment flow. Joule is the
            conversational entry point; people review and approve every recommendation.
          </p>
        </div>

        {/* Work-Journey Visual Progress Track */}
        <div className="mt-9">
          <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
            <span className="font-mono">Employee journey progression</span>
            <span className="font-mono tabular-nums text-slate-700">
              Stage 0{activeIndex + 1} / 0{FIVE_AGENTS.length} · {activeAgent.stage}
            </span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200">
            <motion.div
              initial={false}
              animate={{ scaleX: (activeIndex + 1) / FIVE_AGENTS.length }}
              transition={{ duration: 0.3, ease: EASE }}
              className="h-full origin-left bg-[#2563EB]"
            />
          </div>
        </div>

        {/* Interactive 5-Agent Tab Bar with Shared Sliding Background */}
        <div
          role="tablist"
          aria-label="Five NeuroBridge AI agents"
          className="mt-5 flex gap-2 overflow-x-auto border-b border-slate-200 pb-4 sm:flex-wrap sm:overflow-visible"
        >
          {FIVE_AGENTS.map((agent, idx) => {
            const isActive = agent.id === activeAgent.id;
            return (
              <button
                key={agent.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectAgent(agent.id)}
                className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'border-[#0B1220] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50 hover:text-slate-950'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-agent-pill"
                    transition={{ duration: 0.22, ease: EASE }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[5px] bg-[#0B1220]"
                  />
                )}
                <span
                  className={`relative z-10 font-mono text-xs tabular-nums ${
                    isActive ? 'text-[#FBBF24]' : 'text-slate-400'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="relative z-10">{agent.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Agent Detail Stage with Smooth Crossfade */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeAgent.id}
            role="tabpanel"
            aria-label={activeAgent.name}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8"
          >
            {/* Left 7 Cols: Role, Summary, Joule Entry Point, Human Approval */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                  <span className="font-mono font-medium text-[#2563EB]">{activeAgent.stage}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeAgent.sapTarget}</span>
                </div>

                <h2 className="mt-2 font-serif text-2xl font-medium text-slate-950 sm:text-3xl">
                  {activeAgent.name}
                </h2>

                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  {activeAgent.summary}
                </p>

                <dl className="mt-7 space-y-4 border-t border-slate-200 pt-6 text-sm">
                  <div>
                    <dt className="font-mono text-xs text-slate-500">Joule conversational entry</dt>
                    <dd className="mt-1 font-mono text-xs leading-relaxed text-slate-900 sm:text-sm">
                      {activeAgent.joulePrompt}
                    </dd>
                  </div>
                  <div className="border-t border-slate-200/80 pt-4">
                    <dt className="font-mono text-xs text-slate-500">Human decision point</dt>
                    <dd className="mt-1 text-slate-700">{activeAgent.humanApproval}</dd>
                  </div>
                  <div className="border-t border-slate-200/80 pt-4">
                    <dt className="font-mono text-xs text-slate-500">
                      Impact on candidate experience
                    </dt>
                    <dd className="mt-1 text-slate-700">{activeAgent.whyItMatters}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right 5 Cols: Agent Before / After Interactive Comparison */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 sm:p-7 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <p className="text-sm font-semibold text-slate-900">In practice</p>

                  <div
                    role="group"
                    aria-label="Toggle before and after agent transformation"
                    className="inline-flex rounded-md border border-slate-200 bg-slate-100 p-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setComparisonView('before')}
                      className={`min-h-[36px] rounded px-3.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        comparisonView === 'before'
                          ? 'bg-[#0B1220] text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Before
                    </button>
                    <button
                      type="button"
                      onClick={() => setComparisonView('after')}
                      className={`min-h-[36px] rounded px-3.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        comparisonView === 'after'
                          ? 'bg-[#2563EB] text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      After
                    </button>
                  </div>
                </div>

                <div className="mt-6 min-h-[140px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${activeAgent.id}-${comparisonView}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: EASE }}
                    >
                      <p className="font-mono text-xs text-slate-500">
                        {comparisonView === 'before'
                          ? activeAgent.beforeLabel
                          : activeAgent.afterLabel}
                      </p>

                      <p
                        className={`mt-3 font-serif text-xl leading-relaxed ${
                          comparisonView === 'before' ? 'text-slate-600 italic' : 'text-slate-950'
                        }`}
                      >
                        {comparisonView === 'before'
                          ? activeAgent.beforeText
                          : activeAgent.afterText}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">
                  {comparisonView === 'before'
                    ? 'Status: Unstructured default — higher ambiguity and cognitive load.'
                    : 'Status: NeuroBridge draft — ready for human review and approval.'}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* High-Contrast Featured Before / After Toggle (Daily Work — Manager Coach Signature Example) */}
        <div className="mt-10 rounded-lg border border-[#1E2C47] bg-[#0B1220] p-6 text-white sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#22304A] pb-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs text-[#FBBF24]">
                Daily Work · Manager Coach Agent — Example Rewrite
              </p>
              <h2 className="mt-1 text-lg font-semibold text-white">
                From vague expectation to clear, written direction
              </h2>
            </div>

            <div
              role="group"
              aria-label="Manager Coach before and after toggle"
              className="inline-flex w-full self-start rounded-md border border-[#2A3C5E] bg-[#131D31] p-1 sm:w-auto sm:self-auto"
            >
              <button
                type="button"
                onClick={() => setCoachQuickView('before')}
                className={`min-h-[38px] flex-1 rounded px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 sm:flex-none cursor-pointer ${
                  coachQuickView === 'before'
                    ? 'bg-white text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setCoachQuickView('after')}
                className={`min-h-[38px] flex-1 rounded px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 sm:flex-none cursor-pointer ${
                  coachQuickView === 'after'
                    ? 'bg-[#F59E0B] text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                After
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={coachQuickView}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.16, ease: EASE }}
                >
                  <p className="font-mono text-xs text-slate-400">
                    {coachQuickView === 'before'
                      ? 'Before — Ambiguous manager message'
                      : 'After — Manager Coach rewritten brief'}
                  </p>
                  <p className="mt-2 font-serif text-2xl leading-snug text-white sm:text-3xl">
                    {coachQuickView === 'before' ? (
                      <span className="italic text-slate-300">“Whenever you get a second.”</span>
                    ) : (
                      <span className="text-[#FBBF24]">“Review lines 40–80, reply by 3 PM.”</span>
                    )}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="md:col-span-4 md:text-right">
              <button
                type="button"
                onClick={() =>
                  setCoachQuickView((prev) => (prev === 'before' ? 'after' : 'before'))
                }
                className="inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-[#FBBF24] hover:text-[#FDE68A] whitespace-nowrap cursor-pointer"
              >
                <span>
                  {coachQuickView === 'before'
                    ? 'See Manager Coach rewrite'
                    : 'Compare with original'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Target SAP Integration Summary Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm">
          <span className="font-mono text-xs text-slate-500">Target SAP integration</span>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-medium text-slate-800">
            <span>SAP BTP</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>SuccessFactors</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>Talent Intelligence Hub</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>SAP Analytics Cloud</span>
          </div>
        </div>
      </div>
    </section>
  );
}
