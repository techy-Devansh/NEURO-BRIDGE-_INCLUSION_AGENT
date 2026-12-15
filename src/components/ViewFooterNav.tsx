import { ArrowLeft, ArrowRight, LayoutGrid } from 'lucide-react';
import { VIEW_ORDER, type ViewId } from '../types/views';

interface ViewFooterNavProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
}

export function ViewFooterNav({ activeView, onSelectView }: ViewFooterNavProps) {
  const currentIndex = VIEW_ORDER.findIndex((v) => v.id === activeView);
  const prevView = currentIndex > 0 ? VIEW_ORDER[currentIndex - 1] : null;
  const nextView =
    currentIndex >= 0 && currentIndex < VIEW_ORDER.length - 1
      ? VIEW_ORDER[currentIndex + 1]
      : null;

  return (
    <div className="border-t border-[#1E2C47] bg-[#0B1220] text-white">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
        {/* Stepper / Window Switcher Bar */}
        {activeView !== 'overview' && (
          <div className="mb-8 flex flex-col items-stretch justify-between gap-3 border-b border-[#1E2C47] pb-8 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3">
              {prevView && (
                <button
                  type="button"
                  onClick={() => onSelectView(prevView.id)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#2B3D5E] bg-[#131D31] px-4 py-2 text-sm font-medium text-slate-200 whitespace-nowrap transition-colors duration-150 hover:border-slate-400 hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{prevView.shortLabel}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onSelectView('overview')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#2B3D5E] bg-transparent px-4 py-2 text-sm font-medium text-slate-300 whitespace-nowrap transition-colors duration-150 hover:border-[#F59E0B] hover:text-[#FBBF24] cursor-pointer"
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                <span>All Views</span>
              </button>
            </div>

            {nextView && (
              <button
                type="button"
                onClick={() => onSelectView(nextView.id)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#F59E0B] px-5 py-2 text-sm font-semibold text-slate-950 whitespace-nowrap transition-colors duration-150 hover:bg-[#FBBF24] cursor-pointer"
              >
                <span>Next: {nextView.title}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {/* Quiet Institutional Footer */}
        <footer className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-lg font-semibold text-white">NeuroBridge AI</p>
            <p className="mt-1 text-xs text-slate-400">
              SAP Hackfest 2026 — Internal Round · Theme 2 · Inclusive Workforce
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-300">
            {VIEW_ORDER.filter((v) => v.id !== 'overview').map((view) => (
              <button
                key={view.id}
                type="button"
                onClick={() => onSelectView(view.id)}
                className={`whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  activeView === view.id
                    ? 'text-[#FBBF24]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {view.shortLabel}
              </button>
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}
