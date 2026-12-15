import { useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import type { ViewId } from '../types/views';

interface TopBarProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
}

const NAV_TABS: { id: ViewId; label: string }[] = [
  { id: 'decision', label: 'Decision' },
  { id: 'problem', label: 'Problem & Needs' },
  { id: 'real-world', label: 'Real-World Lab' },
  { id: 'safeguards', label: 'Safeguards' },
  { id: 'sap-stack', label: 'SAP Stack' },
];

export function TopBar({ activeView, onSelectView }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: ViewId) => {
    setMobileOpen(false);
    onSelectView(view);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E2C47] bg-[#0B1220]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark (returns to Overview window) */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="font-serif text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:text-[#FBBF24]"
        >
          NeuroBridge AI
        </button>

        {/* Zone 2: 5 concise single-line view switcher tabs */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleSelect(tab.id)}
                className={`relative py-2 tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-[#FBBF24]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="topbar-active-underline"
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#F59E0B]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action CTA (opens Five Agents window) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('solution')}
            aria-current={activeView === 'solution' ? 'page' : undefined}
            className={`hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
              activeView === 'solution'
                ? 'bg-[#2563EB] text-white'
                : 'bg-[#F59E0B] text-slate-950 hover:bg-[#FBBF24]'
            }`}
          >
            See the solution
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#243452] bg-[#131D31] text-slate-100 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dedicated View Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1E2C47] bg-[#0F172A] px-4 py-4 sm:px-6 lg:hidden">
          <nav aria-label="Mobile sections" className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleSelect('overview')}
              className={`flex min-h-[44px] items-center rounded-md px-3 text-left text-sm font-medium cursor-pointer ${
                activeView === 'overview'
                  ? 'bg-[#1A2742] text-[#FBBF24]'
                  : 'text-slate-200 hover:bg-[#131D31] hover:text-white'
              }`}
            >
              Overview
            </button>
            {NAV_TABS.map((tab) => {
              const isActive = activeView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelect(tab.id)}
                  className={`flex min-h-[44px] items-center rounded-md px-3 text-left text-sm font-medium cursor-pointer ${
                    isActive
                      ? 'bg-[#1A2742] text-[#FBBF24]'
                      : 'text-slate-200 hover:bg-[#131D31] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('team')}
              className={`flex min-h-[44px] items-center rounded-md px-3 text-left text-sm font-medium cursor-pointer ${
                activeView === 'team'
                  ? 'bg-[#1A2742] text-[#FBBF24]'
                  : 'text-slate-200 hover:bg-[#131D31] hover:text-white'
              }`}
            >
              Meet the Team
            </button>
            <button
              type="button"
              onClick={() => handleSelect('solution')}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#F59E0B] px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-[#FBBF24] sm:col-span-2 cursor-pointer"
            >
              See the solution
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
