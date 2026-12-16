import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES, TEAM_ROLES } from '../data/neurobridgeData';
import type { ViewId } from '../types/views';
import { EditorialImage } from './EditorialImage';

interface TeamViewSectionProps {
  onSelectView: (view: ViewId) => void;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function TeamViewSection({ onSelectView }: TeamViewSectionProps) {
  return (
    <section id="team" className="min-h-[calc(100vh-14rem)] bg-[#F8FAFC] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header + Documentary Collaboration Visual */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
              SAP Hackfest 2026 · Theme · Inclusive Workforce
            </p>
            <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Meet the NeuroBridge AI team.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              A multidisciplinary team designing candidate-centred neuroinclusion natively inside
              SAP SuccessFactors, SAP BTP, and SAP Joule workflows.
            </p>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={GENERATED_IMAGES.teamHandoff}
              alt="Two colleagues collaborating calmly inside a quiet acoustic booth reviewing structured project briefs"
              figureNumber="Fig. 08"
              caption="Calm, structured collaboration built around written clarity and shared consent."
              aspectClass="aspect-[16/9]"
            />
          </div>
        </div>

        {/* Team Role Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {TEAM_ROLES.map((member, index) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: index * 0.045, ease: EASE }}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6"
            >
              <div>
                <span className="font-mono text-xs text-[#B45309] tabular-nums">
                  0{index + 1}
                </span>
                <h2 className="mt-3 font-serif text-xl font-medium text-slate-950">
                  {member.name}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#2563EB]">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.focus}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mission & Quick Jump Card */}
        <div className="mt-10 grid grid-cols-1 items-center gap-6 rounded-lg border border-[#1E2C47] bg-[#0B1220] p-6 text-white sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-[#FBBF24]">Our Core Principle</p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-white sm:text-3xl">
              Test the skills the job needs, not the confidence the interview needs.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Every recommendation starts with candidate consent, explains its reasoning in plain
              language, and leaves every hiring and accommodation decision firmly in human hands.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
            <button
              type="button"
              onClick={() => onSelectView('solution')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap transition-colors duration-150 hover:bg-[#FBBF24] cursor-pointer"
            >
              <span>Explore Five Agents</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onSelectView('safeguards')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#334668] bg-[#131D31] px-5 py-2.5 text-sm font-medium text-slate-100 whitespace-nowrap transition-colors duration-150 hover:border-slate-400 cursor-pointer"
            >
              Try Joule Approval Card
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
