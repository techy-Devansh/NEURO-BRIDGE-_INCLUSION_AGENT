import { useState } from 'react';
import {
  GENERATED_IMAGES,
  INTERVIEW_PICK_TRAITS,
  SPECIALIST_TRAITS,
} from '../data/neurobridgeData';
import { EditorialImage } from './EditorialImage';
import { EvaluationSignalVisual } from './EditorialVisuals';

type EvaluationLens = 'interview' | 'skill';

export function HiringDecisionSection() {
  const [lens, setLens] = useState<EvaluationLens>('interview');

  const specialistSelected = lens === 'skill';
  const interviewPickSelected = lens === 'interview';

  return (
    <section id="decision" className="min-h-[calc(100vh-14rem)] bg-[#F8FAFC] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
              Fig. 02 — The Hiring Decision
            </p>
            <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-slate-950 sm:text-4xl">
              Who gets the job?
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Compare how the same two candidates fare under a traditional live interview versus a
              skill-first evaluation.
            </p>
          </div>

          {/* Interactive Evaluation Lens Switch */}
          <div
            role="tablist"
            aria-label="Evaluation method comparison"
            className="inline-flex w-full self-start rounded-lg border border-slate-200 bg-slate-100 p-1 sm:w-auto md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={lens === 'interview'}
              onClick={() => setLens('interview')}
              className={`min-h-[40px] flex-1 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 sm:flex-none cursor-pointer ${
                lens === 'interview'
                  ? 'bg-[#0B1220] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Traditional interview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={lens === 'skill'}
              onClick={() => setLens('skill')}
              className={`min-h-[40px] flex-1 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 sm:flex-none cursor-pointer ${
                lens === 'skill'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              NeuroBridge skill-first
            </button>
          </div>
        </div>

        {/* Animated Evaluation Signal Comparison Visual */}
        <div className="mt-8">
          <EvaluationSignalVisual lens={lens} />
        </div>

        {/* Side-by-Side Candidate Comparison */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Candidate A: The Specialist */}
          <article
            className={`flex flex-col justify-between rounded-lg border bg-white p-6 transition-colors duration-200 sm:p-7 ${
              specialistSelected ? 'border-[#2563EB] ring-1 ring-[#2563EB]/20' : 'border-slate-200'
            }`}
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <p className="font-mono text-xs text-slate-500">Candidate A</p>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-slate-950">
                    The Specialist
                  </h2>
                </div>
                <span
                  className={`text-xs font-semibold ${
                    specialistSelected ? 'text-[#2563EB]' : 'text-slate-500'
                  }`}
                >
                  {specialistSelected
                    ? 'Selected — Highest job competence'
                    : 'Not selected in live panel'}
                </span>
              </div>

              <p className="mt-4 text-sm font-medium text-slate-800">
                An autistic QA automation tester.
              </p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600">
                {SPECIALIST_TRAITS.map((trait) => (
                  <li key={trait} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                        specialistSelected ? 'bg-[#2563EB]' : 'bg-slate-400'
                      }`}
                    />
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-600">
              {specialistSelected
                ? 'Measured on asynchronous bug-isolation accuracy across production code.'
                : 'Penalized by spontaneous group speaking and eye-contact norms.'}
            </div>
          </article>

          {/* Candidate B: The Interview Pick */}
          <article
            className={`flex flex-col justify-between rounded-lg border bg-white p-6 transition-colors duration-200 sm:p-7 ${
              interviewPickSelected
                ? 'border-[#0B1220] ring-1 ring-[#0B1220]/15'
                : 'border-slate-200'
            }`}
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <p className="font-mono text-xs text-slate-500">Candidate B</p>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-slate-950">
                    The Interview Pick
                  </h2>
                </div>
                <span
                  className={`text-xs font-semibold ${
                    interviewPickSelected ? 'text-[#0B1220]' : 'text-slate-500'
                  }`}
                >
                  {interviewPickSelected
                    ? "Company's choice — Performed better in interview"
                    : 'Ranked second on technical QA rubric'}
                </span>
              </div>

              <p className="mt-4 text-sm font-medium text-slate-800">
                Strong conversational presence in group settings.
              </p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600">
                {INTERVIEW_PICK_TRAITS.map((trait) => (
                  <li key={trait} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                    />
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-600">
              {interviewPickSelected
                ? 'Selected because he performs better in the live interview.'
                : 'Technical score trails The Specialist when code quality is tested directly.'}
            </div>
          </article>
        </div>

        {/* Analysis + Editorial Async Skill Visual Split */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="font-mono text-xs text-[#B45309]">The Company&apos;s Choice</p>
              <p className="mt-2 text-lg font-medium leading-relaxed text-slate-950">
                It selects the Interview Pick, because he performs better in the interview.
              </p>

              <div className="mt-6 border-t border-slate-200 pt-6">
                <p className="font-mono text-xs text-slate-500">What Happened?</p>
                <p className="mt-2 text-base leading-relaxed text-slate-700">
                  The company tested who was better at interviews, not who was better at the actual
                  job. The real job skills were never tested. Social performance, not competence,
                  decided the outcome.
                </p>
              </div>
            </div>

            <blockquote className="mt-8 rounded-md border border-[#1E2C47] bg-[#0B1220] p-6 text-white">
              <p className="font-serif text-xl italic leading-snug text-white sm:text-2xl">
                “I can find a bug in <span className="text-[#FBBF24]">40,000 lines of code.</span> I
                cannot survive a group discussion.”
              </p>
              <footer className="mt-4 border-t border-[#1E2C47] pt-3.5 text-xs leading-relaxed text-slate-300">
                This is the problem NeuroBridge AI addresses:{' '}
                <strong className="font-semibold text-white">
                  test the skills the job needs, not the confidence the interview needs.
                </strong>
              </footer>
            </blockquote>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <EditorialImage
              src={GENERATED_IMAGES.asyncAssessment}
              alt="Software QA engineer completing an asynchronous written technical evaluation with clear specification notes"
              figureNumber="Fig. 02b"
              caption="Evaluating real engineering competence through self-paced written code tasks instead of group small talk."
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px]"
              className="flex h-full flex-col"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
