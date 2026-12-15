export interface AgentSpec {
  id: string;
  stage: string;
  shortLabel: string;
  name: string;
  summary: string;
  joulePrompt: string;
  humanApproval: string;
  sapTarget: string;
  beforeLabel: string;
  beforeText: string;
  afterLabel: string;
  afterText: string;
  whyItMatters: string;
}

export interface SapAlignmentRow {
  userNeed: string;
  agentId: string;
  agentName: string;
  sapIntegration: string;
}

export interface TeamMember {
  name: string;
  role: string;
  focus: string;
}

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hero_focused_engineer_1797275836619.jpg',
  sensoryWorkspace: '/src/assets/images/sensory_quiet_workspace_1797275838625.jpg',
  codeReview: '/src/assets/images/calm_code_review_1797275837577.jpg',
  asyncAssessment: '/src/assets/images/async_skill_assessment_1797354769778.jpg',
  teamHandoff: '/src/assets/images/inclusive_team_handoff_1797354769580.jpg',
} as const;

export const SPECIALIST_TRAITS = [
  'Very good at finding bugs',
  'Excellent concentration',
  'Identifies patterns in thousands of lines of code',
  'Struggles with eye contact and speaking in group discussions',
];

export const INTERVIEW_PICK_TRAITS = [
  'Average technical skills',
  'Very confident in interviews',
  'Excellent at small talk and communicating in groups',
];

export const PROCESS_SHORTFALLS = [
  {
    index: '01',
    title: 'Rigid CV screening',
    detail: 'CV filters can miss relevant skills and nontraditional experience.',
  },
  {
    index: '02',
    title: 'Social-performance interviews',
    detail: 'Live panels reward eye contact and quick verbal responses over job competence.',
  },
  {
    index: '03',
    title: 'Unmet daily workplace barriers',
    detail: 'Sensory barriers and vague feedback make daily work harder to sustain.',
  },
];

export const CANDIDATE_NEEDS = [
  {
    index: '01',
    title: 'Fair, skill-first evaluation',
    quote: '“Evaluate my code, not my eye contact.”',
    description: 'Assess core engineering and QA competence directly rather than social fluency.',
    validation: 'Strong skills yet 40+ ATS rejections; interviews rehearsed 20+ times, still freezes.',
  },
  {
    index: '02',
    title: 'Async, self-paced tasks',
    quote: '“Let me show skill through written, take-home work.”',
    description: 'Replace rapid-fire verbal panels with structured asynchronous technical demonstrations.',
    validation: 'Co-design sessions with autistic candidates planned in the pilot.',
  },
  {
    index: '03',
    title: 'Sensory-safe workspace',
    quote: '“Open office feels like a stadium.”',
    description: 'A quiet desk, predictable lighting, and a clear daily schedule.',
    validation: 'Direct persona evidence from workplace sensory interviews.',
  },
  {
    index: '04',
    title: 'Clear, written direction',
    quote: 'Exact tasks and deadlines, not “whenever you get a second.”',
    description: 'Unambiguous written scope, line references, and explicit response windows.',
    validation: 'Masking and vague requests drive cognitive overload and burnout.',
  },
];

export const FIVE_AGENTS: AgentSpec[] = [
  {
    id: 'bias-audit',
    stage: 'Pre-Hiring',
    shortLabel: 'Bias Audit',
    name: 'Bias Audit Agent',
    summary:
      'Rewrites job descriptions, removes “thrive in chaos”-style exclusion, and adds clear, skill-first language before requisitions publish.',
    joulePrompt: '“Audit QA Automation Requisition #4082 for exclusionary language.”',
    humanApproval: 'Recruiter reviews highlighted phrases and approves each wording change.',
    sapTarget: 'SuccessFactors Job Requisition + BTP Document AI',
    beforeLabel: 'Exclusionary job ad',
    beforeText:
      '“Must thrive in chaos, think on your feet in fast-paced brainstorms, and be a natural culture-fit communicator.”',
    afterLabel: 'Skill-first job ad',
    afterText:
      '“Identify regression defects in automated test suites, document reproducible steps in writing, and collaborate via structured sprint handoffs.”',
    whyItMatters: 'Prevents qualified candidates from self-selecting out or being screened out before applying.',
  },
  {
    id: 'interview',
    stage: 'Hiring',
    shortLabel: 'Interview',
    name: 'Interview Agent',
    summary:
      'Adds asynchronous, skill-first tasks candidates can complete at their own pace so hiring teams evaluate real work instead of group small talk.',
    joulePrompt: '“Generate an asynchronous QA defect-isolation exercise with written grading criteria.”',
    humanApproval: 'Hiring manager approves rubric weights; candidate chooses async or live format.',
    sapTarget: 'SuccessFactors Recruiting + Joule (target via BTP)',
    beforeLabel: 'Standard group panel',
    beforeText:
      '“45-minute unscripted 4-person panel graded on executive presence, rapid verbal recall, and spontaneous small talk.”',
    afterLabel: 'Async skill-first task',
    afterText:
      '“Self-paced 90-minute repository debugging task with written instructions, clear acceptance criteria, and blind code rubric.”',
    whyItMatters: 'Tests the skills the job actually requires rather than interview confidence.',
  },
  {
    id: 'sensory-setup',
    stage: 'Onboarding',
    shortLabel: 'Sensory Setup',
    name: 'Sensory Setup Agent',
    summary:
      'Suggests a quiet desk, predictable lighting, noise-canceling headphones, and structured onboarding schedule for candidate review.',
    joulePrompt: '“Prepare Day-1 sensory accommodation options for candidate review.”',
    humanApproval: 'Candidate consents to selected adjustments; HR approves with one click.',
    sapTarget: 'Employee Central (approved accommodations only)',
    beforeLabel: 'Default open-office desk',
    beforeText:
      '“Assigned hot-desk near central walkway under bright overhead fluorescents with ad-hoc Day-1 drop-in meetings.”',
    afterLabel: 'Consented quiet-zone setup',
    afterText:
      '“Quiet-zone desk in Zone B, matte screen filter, acoustic headphones, and written Day-1 schedule sent 48 hours ahead.”',
    whyItMatters: 'Eliminates sensory fatigue from day one without requiring candidates to repeatedly self-advocate.',
  },
  {
    id: 'manager-coach',
    stage: 'Daily Work',
    shortLabel: 'Manager Coach',
    name: 'Manager Coach Agent',
    summary:
      'Turns vague verbal or chat requests like “whenever you get a second” into clear, written direction with exact scope and deadlines.',
    joulePrompt: '“Clarify this task handoff into an unambiguous written brief.”',
    humanApproval: 'Manager edits and sends the clarified message directly in their workflow.',
    sapTarget: 'Joule Copilot inside SuccessFactors',
    beforeLabel: 'Vague request',
    beforeText: '“Whenever you get a second.”',
    afterLabel: 'Clear written direction',
    afterText: '“Review lines 40–80, reply by 3 PM.”',
    whyItMatters: 'Removes ambiguity and hidden urgency cues that cause masking and burnout.',
  },
  {
    id: 'retention',
    stage: 'Ongoing',
    shortLabel: 'Retention',
    name: 'Retention Agent',
    summary:
      'Uses voluntary, opt-in check-ins to suggest workplace adjustments early—without silent wellbeing monitoring or surveillance.',
    joulePrompt: '“Send optional monthly workspace friction check-in (candidate opt-in active).”',
    humanApproval: 'Employee owns responses and chooses whether any adjustment proposal reaches HR.',
    sapTarget: 'Talent Intelligence Hub + SAP Analytics Cloud',
    beforeLabel: 'Reactive exit feedback',
    beforeText:
      '“Issues surface only during annual reviews or exit interviews after months of unaddressed overload.”',
    afterLabel: 'Opt-in early support',
    afterText:
      '“Lightweight opt-in check-in flags lighting glare early and drafts a consented workspace adjustment before burnout builds.”',
    whyItMatters: 'Sustains long-term inclusion while strictly respecting employee autonomy and privacy.',
  },
];

export const SAP_ALIGNMENT_ROWS: SapAlignmentRow[] = [
  {
    userNeed: 'Fair, skill-first evaluation',
    agentId: 'interview',
    agentName: 'Interview Agent',
    sapIntegration: 'SuccessFactors Recruiting + Joule (target via BTP)',
  },
  {
    userNeed: 'Bias-free job ads',
    agentId: 'bias-audit',
    agentName: 'Bias Audit Agent',
    sapIntegration: 'SuccessFactors Job Requisition + BTP Document AI',
  },
  {
    userNeed: 'Sensory-safe workspace',
    agentId: 'sensory-setup',
    agentName: 'Sensory Setup Agent',
    sapIntegration: 'Employee Central (approved accommodations only)',
  },
  {
    userNeed: 'Clear manager communication',
    agentId: 'manager-coach',
    agentName: 'Manager Coach Agent',
    sapIntegration: 'Joule Copilot inside SuccessFactors',
  },
  {
    userNeed: 'Retention & wellbeing tracking',
    agentId: 'retention',
    agentName: 'Retention Agent',
    sapIntegration: 'Talent Intelligence Hub + SAP Analytics Cloud',
  },
];

export const TECH_STACK_ITEMS = [
  { layer: 'Frontend', technology: 'React.js' },
  { layer: 'Backend', technology: 'Node.js' },
  { layer: 'Database', technology: 'Secure Data Storage' },
  { layer: 'Integration', technology: 'SAP BTP / SAP APIs' },
  { layer: 'AI layer', technology: 'AI-powered agents' },
];

export const TEAM_ROLES: TeamMember[] = [
  {
    name: 'Product & Inclusion Lead',
    role: 'Candidate Co-Design & Research',
    focus: 'Persona validation, sensory needs mapping, and consent-first UX flows.',
  },
  {
    name: 'SAP Architecture Lead',
    role: 'SAP BTP & SuccessFactors',
    focus: 'SuccessFactors Recruiting, Employee Central, and Joule card integration design.',
  },
  {
    name: 'Multi-Agent AI Engineer',
    role: 'Agent Orchestration & Safeguards',
    focus: 'Five-agent pipeline, plain-language rationale generation, and audit logging.',
  },
  {
    name: 'Full-Stack Engineer',
    role: 'React.js & Node.js Prototype',
    focus: 'Interactive skill-first workspace, Joule approval interface, and accessibility.',
  },
];

export interface RealWorldScenario {
  id: string;
  index: string;
  stage: string;
  shortTitle: string;
  problemTitle: string;
  realWorldTrigger: string;
  whyItFails: string;
  flaggedBarriers: string[];
  agentId: string;
  agentName: string;
  sapTouchpoint: string;
  neuroBridgeResponse: string;
  consentAndApproval: string;
  measurableShift: {
    beforeLabel: string;
    beforeValue: string;
    afterLabel: string;
    afterValue: string;
  };
}

export const REAL_WORLD_SCENARIOS: RealWorldScenario[] = [
  {
    id: 'ats-exclusion',
    index: '01',
    stage: 'Pre-Hiring',
    shortTitle: 'ATS & Job Ad Bias',
    problemTitle: '40+ ATS rejections despite strong QA automation skills',
    realWorldTrigger:
      'Job posting demands a “high-energy rockstar who thrives in chaos, loves spontaneous brainstorming, and fits our loud open-floor culture.”',
    whyItFails:
      'Automated keyword filters and culture-coded language screen out neurodivergent specialists before a hiring manager ever sees their test-suite portfolio.',
    flaggedBarriers: [
      '“Thrives in chaos” penalizes candidates who rely on predictable workflows',
      '“Spontaneous brainstorming” favors verbal speed over deep technical analysis',
      'Keyword ATS filter ignores non-traditional career paths and GitHub QA work',
    ],
    agentId: 'bias-audit',
    agentName: 'Bias Audit Agent',
    sapTouchpoint: 'SuccessFactors Job Requisition + BTP Document AI',
    neuroBridgeResponse:
      'Flags exclusionary phrases in the requisition draft and replaces them with observable QA deliverables: “Isolate regression bugs in automated test suites, document reproducible cases in writing, and review PRs asynchronously.”',
    consentAndApproval:
      'Recruiter inspects highlighted edits side-by-side and approves publication with one click.',
    measurableShift: {
      beforeLabel: 'Screening criterion',
      beforeValue: 'Culture buzzwords & rigid CV dates',
      afterLabel: 'NeuroBridge criterion',
      afterValue: 'Verified QA & defect-isolation skills',
    },
  },
  {
    id: 'panel-freeze',
    index: '02',
    stage: 'Hiring',
    shortTitle: 'Live Panel Freeze',
    problemTitle: 'Rehearsed 20+ times, still freezes in a 4-person live panel',
    realWorldTrigger:
      'Candidate who spots defects across 40,000 lines of code is evaluated via an unscripted 45-minute group discussion with overlapping questions.',
    whyItFails:
      'Rapid social turn-taking and sustained eye contact overload working memory, masking real engineering ability behind interview anxiety.',
    flaggedBarriers: [
      'Unannounced follow-up questions prevent structured technical reasoning',
      'Eye-contact and small-talk impressions outweigh actual debugging output',
      'No written prompt provided ahead of the session',
    ],
    agentId: 'interview',
    agentName: 'Interview Agent',
    sapTouchpoint: 'SuccessFactors Recruiting + Joule',
    neuroBridgeResponse:
      'Offers an equal-weight asynchronous 90-minute repository debugging exercise with written acceptance criteria, paired with a blind rubric focused strictly on test coverage and bug accuracy.',
    consentAndApproval:
      'Candidate chooses async or structured written-ahead interview; hiring manager approves rubric.',
    measurableShift: {
      beforeLabel: 'Evaluated signal',
      beforeValue: 'Verbal speed & eye contact',
      afterLabel: 'NeuroBridge signal',
      afterValue: 'Actual code & QA defect precision',
    },
  },
  {
    id: 'sensory-stadium',
    index: '03',
    stage: 'Onboarding',
    shortTitle: 'Sensory Overload',
    problemTitle: '“Open office feels like a stadium” on Day 1',
    realWorldTrigger:
      'New hire is seated beside a high-traffic walkway under flickering overhead fluorescents with unscheduled drop-in introductions all afternoon.',
    whyItFails:
      'Continuous auditory and visual overload drains energy needed for code analysis and forces exhausting masking from the first week.',
    flaggedBarriers: [
      'High ambient noise and visual movement beside main office corridor',
      'Harsh overhead lighting without matte glare protection',
      'Unpredictable ad-hoc schedule with zero written agenda',
    ],
    agentId: 'sensory-setup',
    agentName: 'Sensory Setup Agent',
    sapTouchpoint: 'Employee Central (approved accommodations only)',
    neuroBridgeResponse:
      'Proposes Quiet Zone B desk placement, matte screen filter, noise-canceling headphones, and a written Day-1 schedule delivered 48 hours before arrival.',
    consentAndApproval:
      'Candidate reviews and consents to each item; HR approves in Joule with one click and logs it reversibly.',
    measurableShift: {
      beforeLabel: 'Day-1 environment',
      beforeValue: 'Open walkway hot-desk & ad-hoc visits',
      afterLabel: 'NeuroBridge environment',
      afterValue: 'Consented Quiet Zone B & written agenda',
    },
  },
  {
    id: 'vague-handoff',
    index: '04',
    stage: 'Daily Work',
    shortTitle: 'Vague Manager Pings',
    problemTitle: '“Whenever you get a second” triggers guesswork and burnout',
    realWorldTrigger:
      'Manager messages: “Hey, take a look at the release script whenever you get a second and let’s touch base later.”',
    whyItFails:
      'Hidden urgency, undefined scope, and missing deadlines force neurodivergent employees to spend hours guessing expectations instead of solving the task.',
    flaggedBarriers: [
      '“Whenever you get a second” hides actual priority and deadline',
      'No file path, line range, or definition of done',
      '“Touch base later” leaves communication channel and time unspecified',
    ],
    agentId: 'manager-coach',
    agentName: 'Manager Coach Agent',
    sapTouchpoint: 'Joule Copilot inside SuccessFactors',
    neuroBridgeResponse:
      'Drafts an unambiguous written handoff: “Review lines 40–80 in release_check.ts for timeout regressions; reply in thread by 3:00 PM today.”',
    consentAndApproval:
      'Manager edits if needed and sends directly—building predictable clarity across the entire team.',
    measurableShift: {
      beforeLabel: 'Task direction',
      beforeValue: '“Whenever you get a second.”',
      afterLabel: 'NeuroBridge direction',
      afterValue: '“Review lines 40–80, reply by 3 PM.”',
    },
  },
];

export const LIVE_MESSAGE_PRESETS = [
  {
    label: 'Vague manager ping',
    text: 'Hey, can you look over the checkout test suite whenever you get a second? Let’s sync later.',
  },
  {
    label: 'Exclusionary job ad',
    text: 'We need a high-energy rockstar who thrives in chaos and loves spontaneous group brainstorms.',
  },
  {
    label: 'Unplanned desk drop-in',
    text: 'Just swing by my desk in the open floor area sometime this afternoon to talk through the sprint.',
  },
];

