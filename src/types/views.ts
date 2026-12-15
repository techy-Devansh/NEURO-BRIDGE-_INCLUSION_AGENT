export type ViewId =
  | 'overview'
  | 'decision'
  | 'problem'
  | 'real-world'
  | 'solution'
  | 'safeguards'
  | 'sap-stack'
  | 'team';

export interface ViewMeta {
  id: ViewId;
  figure: string;
  title: string;
  shortLabel: string;
  summary: string;
}

export const VIEW_ORDER: ViewMeta[] = [
  {
    id: 'overview',
    figure: 'Fig. 01',
    title: 'Overview',
    shortLabel: 'Overview',
    summary: 'NeuroBridge AI thesis, SAP Hackfest 2026 context, and chapter directory.',
  },
  {
    id: 'decision',
    figure: 'Fig. 02',
    title: 'The Hiring Decision',
    shortLabel: 'Decision',
    summary: 'Compare The Specialist vs. The Interview Pick under live and skill-first lenses.',
  },
  {
    id: 'problem',
    figure: 'Fig. 03–04',
    title: 'Problem & Candidate Needs',
    shortLabel: 'Problem & Needs',
    summary: 'CDC & WHO evidence, where hiring falls short, and four validated candidate needs.',
  },
  {
    id: 'real-world',
    figure: 'Interactive Lab',
    title: 'Real-World Problem Lab',
    shortLabel: 'Real-World Lab',
    summary: 'Inspect real workplace barriers and test your own message for a NeuroBridge rewrite.',
  },
  {
    id: 'solution',
    figure: 'Fig. 05',
    title: 'Five Agents Solution',
    shortLabel: 'Five Agents',
    summary: 'Explore all five SAP Joule-connected agents with interactive Before/After views.',
  },
  {
    id: 'safeguards',
    figure: 'Fig. 06',
    title: 'Safeguards & Joule Card',
    shortLabel: 'Safeguards',
    summary: 'Test candidate consent, 1-click HR approval, modification, and reversible audit logs.',
  },
  {
    id: 'sap-stack',
    figure: 'Fig. 07',
    title: 'SAP Alignment & Stack',
    shortLabel: 'SAP Stack',
    summary: 'Target SAP SuccessFactors, BTP, Joule integrations, tech stack, and SAP Store scale.',
  },
  {
    id: 'team',
    figure: 'Team',
    title: 'Meet the Team',
    shortLabel: 'Team',
    summary: 'The multidisciplinary SAP Hackfest 2026 Internal Round team behind NeuroBridge AI.',
  },
];

export function isValidViewId(value: string): value is ViewId {
  return VIEW_ORDER.some((v) => v.id === value);
}
