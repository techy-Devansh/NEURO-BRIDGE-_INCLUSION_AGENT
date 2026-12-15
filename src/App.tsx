/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { HiringDecisionSection } from './components/HiringDecisionSection';
import { ProblemEvidenceSection } from './components/ProblemEvidenceSection';
import { RealWorldResponsesSection } from './components/RealWorldResponsesSection';
import { AgentsSolutionSection } from './components/AgentsSolutionSection';
import { SafeguardsJouleSection } from './components/SafeguardsJouleSection';
import { SapAlignmentSection } from './components/SapAlignmentSection';
import { TeamViewSection } from './components/TeamViewSection';
import { ViewFooterNav } from './components/ViewFooterNav';
import { isValidViewId, type ViewId } from './types/views';

const VIEW_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function getInitialViewFromHash(): ViewId {
  if (typeof window === 'undefined') return 'overview';
  const raw = window.location.hash.replace(/^#/, '');
  if (isValidViewId(raw)) {
    return raw;
  }
  return 'overview';
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>(getInitialViewFromHash);
  const [activeAgentId, setActiveAgentId] = useState<string>('bias-audit');

  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialViewFromHash();
      setActiveView(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectView = (view: ViewId) => {
    setActiveView(view);
    const nextHash = view === 'overview' ? '#overview' : `#${view}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleInspectAgent = (agentId: string) => {
    setActiveAgentId(agentId);
    handleSelectView('solution');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
        <TopBar activeView={activeView} onSelectView={handleSelectView} />

        <main className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.19, ease: VIEW_EASE }}
            >
              {activeView === 'overview' && <HeroSection onSelectView={handleSelectView} />}
              {activeView === 'decision' && <HiringDecisionSection />}
              {activeView === 'problem' && <ProblemEvidenceSection />}
              {activeView === 'real-world' && (
                <RealWorldResponsesSection onOpenAgent={handleInspectAgent} />
              )}
              {activeView === 'solution' && (
                <AgentsSolutionSection
                  activeAgentId={activeAgentId}
                  onSelectAgent={setActiveAgentId}
                />
              )}
              {activeView === 'safeguards' && <SafeguardsJouleSection />}
              {activeView === 'sap-stack' && (
                <SapAlignmentSection onInspectAgent={handleInspectAgent} />
              )}
              {activeView === 'team' && <TeamViewSection onSelectView={handleSelectView} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <ViewFooterNav activeView={activeView} onSelectView={handleSelectView} />
      </div>
    </MotionConfig>
  );
}
