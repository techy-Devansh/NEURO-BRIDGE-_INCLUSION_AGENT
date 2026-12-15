import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/neurobridgeData';
import { VIEW_ORDER, type ViewId } from '../types/views';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onSelectView: (view: ViewId) => void;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({ onSelectView }: HeroSectionProps) {
  const chapters = VIEW_ORDER.filter((v) => v.id !== 'overview');

  return (
    <div id="top">
      {/* Primary Midnight Navy Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#1E2C47] bg-[#0B1220] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[540px] rounded-full bg-[#2563EB]/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[420px] rounded-full bg-[#F59E0B]/8 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          {/* Unboxed editorial metadata strip */}
          <div className="mb-7 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-slate-300">
            <span className="font-mono text-[#FBBF24]">SAP Hackfest 2026 — Internal Round</span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span>Theme 2</span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span>Inclusive Workforce</span>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Narrative Column */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="flex flex-col justify-between lg:col-span-6"
            >
              <div>
                <h1
                  className="font-serif font-medium tracking-[-0.02em] text-white"
                  style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)', lineHeight: 1.07 }}
                >
                  A mind like his{' '}
                  <span className="italic text-[#FBBF24]">shouldn&apos;t be unemployed.</span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed tracking-[0.01em] text-slate-300 sm:text-lg">
                  NeuroBridge AI: a multi-agent inclusion platform that meets neurodivergent talent
                  where they work best.
                </p>

                {/* Primary + Secondary Actions (each opens its own dedicated window) */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectView('solution')}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#F59E0B] px-6 py-3 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FBBF24] cursor-pointer"
                  >
                    <span>See the solution</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectView('team')}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-[#334668] bg-[#131D31] px-6 py-3 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-[#1A2742] cursor-pointer"
                  >
                    Meet the team
                  </button>
                </div>
              </div>

              {/* SAP ecosystem grounding strip */}
              <div className="mt-9 border-t border-[#1E2C47] pt-5">
                <p className="font-mono text-xs text-slate-400">Target SAP Ecosystem</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-slate-100">
                  <span>SAP SuccessFactors</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span>SAP BTP</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span>SAP Joule</span>
                </div>
              </div>
            </motion.div>

            {/* Right Editorial Photography Anchor */}
            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.34, delay: 0.05, ease: EASE }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <EditorialImage
                src={GENERATED_IMAGES.hero}
                alt="Focused QA automation engineer reviewing code in a calm, softly lit architectural workspace"
                figureNumber="Fig. 01"
                caption="Skill-first engineering in a predictable, low-stimulus environment — where deep pattern recognition thrives."
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[240px]"
                className="flex h-full flex-col"
                darkSurface
                priority
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Chapter Directory — Open Any Section as a Dedicated Window */}
      <section className="bg-[#F8FAFC] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
                Interactive Pitch Directory
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-slate-950 sm:text-3xl">
                Open any chapter in its own focused view.
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Select a card below or any tab above to switch views directly.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {chapters.map((chapter, index) => (
              <motion.button
                key={chapter.id}
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: 0.06 + index * 0.04, ease: EASE }}
                onClick={() => onSelectView(chapter.id)}
                className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2563EB] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium text-[#2563EB]">
                      {chapter.figure}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-medium text-slate-950 group-hover:text-[#0B1220]">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{chapter.summary}</p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 group-hover:text-[#2563EB]">
                  <span>Open view</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
