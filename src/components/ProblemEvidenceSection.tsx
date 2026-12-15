import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CANDIDATE_NEEDS,
  GENERATED_IMAGES,
  PROCESS_SHORTFALLS,
} from '../data/neurobridgeData';
import { EditorialImage } from './EditorialImage';

type SubTab = 'problem' | 'needs';
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProblemEvidenceSection() {
  const [subTab, setSubTab] = useState<SubTab>('problem');

  return (
    <section
      id="problem"
      className="min-h-[calc(100vh-14rem)] bg-[#F8FAFC] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Clean View Switcher between Fig. 03 and Fig. 04 */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
              Fig. 03 &amp; Fig. 04 — Research &amp; Candidate Evidence
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Switch between systemic hiring barriers and validated candidate needs.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Problem and Candidate Needs sub-views"
            className="inline-flex w-full rounded-lg border border-slate-200 bg-slate-100 p-1 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'problem'}
              onClick={() => setSubTab('problem')}
              className={`min-h-[42px] flex-1 rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 sm:flex-none cursor-pointer ${
                subTab === 'problem'
                  ? 'bg-[#0B1220] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Fig. 03 · The Problem
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'needs'}
              onClick={() => setSubTab('needs')}
              className={`min-h-[42px] flex-1 rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 sm:flex-none cursor-pointer ${
                subTab === 'needs'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Fig. 04 · Candidate Needs
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
        {/* FIG. 03 — The Problem */}
        {subTab === 'problem' && (
          <motion.div
            key="problem"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE }}
            role="tabpanel"
            aria-label="Fig. 03 — The Problem"
          >
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
                Fig. 03 — The Problem
              </p>
              <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-slate-950 sm:text-4xl">
                Hiring can reward social confidence over job skills. That can screen out
                neurodivergent talent.
              </h1>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left 7 cols */}
              <div className="lg:col-span-7">
                <h2 className="text-sm font-semibold text-slate-900">
                  Where the process falls short
                </h2>
                <ol className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white px-5 sm:px-6">
                  {PROCESS_SHORTFALLS.map((item) => (
                    <li key={item.index} className="grid grid-cols-12 gap-3 py-5 sm:gap-4">
                      <span className="col-span-2 font-mono text-xs font-medium text-[#B45309] tabular-nums sm:col-span-1">
                        {item.index}.
                      </span>
                      <div className="col-span-10 sm:col-span-11">
                        <p className="text-base font-medium text-slate-900">{item.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-7 max-w-2xl space-y-4 text-base leading-relaxed text-slate-600">
                  <p>
                    Neurodivergent talent brings skills across IT, QA, data and operations. Hiring
                    and workplace norms can make those skills harder to demonstrate and sustain.
                  </p>
                  <p>
                    <strong className="font-semibold text-slate-950">SAP Autism at Work</strong>{' '}
                    shows sustained commitment to neuroinclusion. NeuroBridge proposes extending
                    candidate-centred support directly through HR tools.
                  </p>
                </div>
              </div>

              {/* Right 5 cols */}
              <div className="flex flex-col justify-between gap-7 lg:col-span-5">
                <div className="rounded-lg border border-slate-200 bg-white p-6">
                  <h2 className="font-mono text-xs font-medium text-[#2563EB]">Why now</h2>

                  <dl className="mt-5 space-y-5">
                    <div className="border-b border-slate-200 pb-5">
                      <dt className="font-mono text-3xl font-medium tracking-tight text-[#0B1220] tabular-nums sm:text-4xl">
                        1 in 127
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        People worldwide had autism in 2021.{' '}
                        <span className="text-xs text-slate-500">(Source: WHO estimate)</span>
                      </dd>
                    </div>

                    <div className="border-b border-slate-200 pb-5">
                      <dt className="text-base font-semibold text-slate-950">
                        High rates of unemployment or underemployment
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                        Documented among autistic adults in the U.S.{' '}
                        <span className="text-xs text-slate-500">(Source: CDC)</span>
                      </dd>
                    </div>

                    <div>
                      <dt className="text-base font-semibold text-slate-950">
                        Unmet workplace needs
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                        Sensory and communication needs routinely go unmet at work, leading to
                        preventable turnover.
                      </dd>
                    </div>
                  </dl>
                </div>

                <EditorialImage
                  src={GENERATED_IMAGES.codeReview}
                  alt="Engineer examining structured automated test suites on a glare-free monitor"
                  figureNumber="Fig. 03b"
                  caption="Deep technical rigor across IT, QA, data, and operations."
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* FIG. 04 — What the Candidate Needs, and How We Know */}
        {subTab === 'needs' && (
          <motion.div
            key="needs"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE }}
            role="tabpanel"
            aria-label="Fig. 04 — What the Candidate Needs, and How We Know"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              {/* Left 5 cols */}
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
                  Fig. 04 — Candidate Evidence
                </p>
                <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-slate-950 sm:text-4xl">
                  What the candidate needs, and how we know.
                </h1>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Every workflow in NeuroBridge AI maps directly to validated candidate barriers—not
                  assumptions.
                </p>

                <div className="mt-7">
                  <EditorialImage
                    src={GENERATED_IMAGES.sensoryWorkspace}
                    alt="Sensory-safe quiet-zone workstation with acoustic felt dividers and diffused lighting"
                    figureNumber="Fig. 04b"
                    caption="Quiet-zone acoustic desk with predictable indirect lighting and clear visual boundaries."
                    aspectClass="aspect-[4/3]"
                  />
                </div>

                <div className="mt-6 rounded-lg border border-[#1E2C47] bg-[#0B1220] p-5 text-white">
                  <p className="font-mono text-xs text-[#FBBF24]">Tracked pilot outcomes</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-semibold text-white">
                    <span>Task completion</span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span>Access rating</span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span>Approval time</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    SAP Autism at Work demonstrates that structured, candidate-centred support works
                    at enterprise scale.
                  </p>
                </div>
              </div>

              {/* Right 7 cols */}
              <div className="space-y-4 lg:col-span-7">
                {CANDIDATE_NEEDS.map((need) => (
                  <article
                    key={need.index}
                    className="rounded-lg border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 sm:p-7"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-medium text-[#2563EB] tabular-nums">
                        {need.index}.
                      </span>
                      <h2 className="font-serif text-xl font-medium text-slate-950">
                        {need.title}
                      </h2>
                    </div>

                    <p className="mt-3 font-serif text-lg italic text-slate-900">{need.quote}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {need.description}
                    </p>

                    <div className="mt-4 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-600">
                      <span className="font-semibold text-slate-900">Validated: </span>
                      {need.validation}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </section>
  );
}
