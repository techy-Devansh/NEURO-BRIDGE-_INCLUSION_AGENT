import { ArrowUpRight } from 'lucide-react';
import { SAP_ALIGNMENT_ROWS, TECH_STACK_ITEMS } from '../data/neurobridgeData';
import { SapArchitectureDiagram } from './EditorialVisuals';

interface SapAlignmentSectionProps {
  onInspectAgent: (agentId: string) => void;
}

export function SapAlignmentSection({ onInspectAgent }: SapAlignmentSectionProps) {
  return (
    <section
      id="sap-stack"
      className="min-h-[calc(100vh-14rem)] bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
            Fig. 07 — SAP Alignment &amp; Tech Stack
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-slate-950 sm:text-4xl">
            Built for SAP SuccessFactors, BTP, and Joule.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Target SAP integration points; prototype with mock data until each connection is
            available. Click any agent to open its dedicated view.
          </p>
        </div>

        {/* Interactive SAP BTP Architecture Blueprint */}
        <div className="mt-8">
          <SapArchitectureDiagram onInspectAgent={onInspectAgent} />
        </div>

        {/* Mobile Stacked Cards (zero awkward horizontal table scroll on phones) */}
        <div className="mt-8 space-y-3 md:hidden">
          {SAP_ALIGNMENT_ROWS.map((row) => (
            <article
              key={row.agentId}
              className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-5"
            >
              <p className="font-mono text-xs text-slate-500">User need</p>
              <p className="mt-0.5 text-base font-semibold text-slate-950">{row.userNeed}</p>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200 pt-3">
                <button
                  type="button"
                  onClick={() => onInspectAgent(row.agentId)}
                  className="inline-flex min-h-[40px] items-center gap-1 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
                >
                  <span>{row.agentName}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-600">{row.sapIntegration}</p>
            </article>
          ))}
        </div>

        {/* Desktop & Tablet Clean Editorial Table */}
        <div className="mt-10 hidden overflow-hidden rounded-lg border border-slate-200 md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#0B1220] text-xs font-semibold text-slate-200">
                <th scope="col" className="px-6 py-4">
                  User need
                </th>
                <th scope="col" className="px-6 py-4">
                  Agent
                </th>
                <th scope="col" className="px-6 py-4">
                  Proposed SAP integration
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {SAP_ALIGNMENT_ROWS.map((row) => (
                <tr
                  key={row.agentId}
                  className="transition-colors duration-150 hover:bg-slate-50/90"
                >
                  <td className="px-6 py-4 font-medium text-slate-900">{row.userNeed}</td>
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => onInspectAgent(row.agentId)}
                      className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline hover:underline-offset-4 whitespace-nowrap cursor-pointer"
                    >
                      <span>{row.agentName}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </td>
                  <td className="px-6 py-4 text-slate-700">{row.sapIntegration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tech Stack + Future Scale Split */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 lg:col-span-7">
            <h2 className="text-sm font-semibold text-slate-950">Architecture stack</h2>
            <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
              {TECH_STACK_ITEMS.map((item) => (
                <div key={item.layer} className="border-t border-slate-200 pt-3">
                  <dt className="font-mono text-xs text-slate-500">{item.layer}</dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900">{item.technology}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-[#1E2C47] bg-[#0B1220] p-6 text-white sm:p-7 lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-[#FBBF24]">Future scale</p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-white">
                Enterprise distribution via SAP Store
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Inclusion offered as a monthly subscription sold in SAP&apos;s own store to
                companies already using SAP—deploying directly into existing SuccessFactors and
                Joule workflows without standalone HR tooling.
              </p>
            </div>
            <p className="mt-6 border-t border-[#22304A] pt-4 font-mono text-xs text-slate-400">
              Theme 2 · Inclusive Workforce · SAP Hackfest 2026
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
