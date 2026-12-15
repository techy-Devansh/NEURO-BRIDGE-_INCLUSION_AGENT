# NeuroBridge AI

**SAP Hackfest 2026 — Internal Round · Theme 2: Inclusive Workforce**

> *"A mind like his shouldn't be unemployed."*

NeuroBridge AI is an interactive web prototype for a multi-agent inclusion platform designed to integrate with **SAP SuccessFactors**, **SAP BTP**, and **SAP Joule**. It demonstrates how organizations can test the skills a job actually requires—not live interview confidence—while keeping every adjustment consent-first, transparent, and human-approved.

---

## How the Website Works (User Walkthrough)

The application uses a **dedicated multi-view navigation architecture**. Clicking any top navigation tab, chapter card, or action button opens that section in its own focused screen (with browser Back/Forward support and Previous/Next steppers at the bottom).

### Step 1 — Start on the Overview (`#overview`)
- Opens with the core thesis (*"A mind like his shouldn't be unemployed."*) and SAP ecosystem alignment (`SAP SuccessFactors · SAP BTP · SAP Joule`).
- Click **See the solution** to jump straight into the five-agent workflow, **Meet the team** to view the team window, or select any card in the **Interactive Pitch Directory** to open a specific figure directly.

### Step 2 — Compare Hiring Outcomes (`Fig. 02 · Decision`)
- Compares **The Specialist** (an autistic QA automation tester) against **The Interview Pick**.
- Toggle between **Traditional interview** and **NeuroBridge skill-first** at the top right to see the **animated evaluation signal meter** shift from weighing live small talk to weighing actual QA bug-isolation precision—changing who gets selected.

### Step 3 — Explore Research & Candidate Evidence (`Fig. 03–04 · Problem & Needs`)
- Use the sub-tabs to switch cleanly between:
  - **Fig. 03 · The Problem:** Systemic hiring shortfalls alongside grounded CDC and WHO (1 in 127) evidence and SAP Autism at Work context.
  - **Fig. 04 · Candidate Needs:** Four validated candidate needs (skill-first evaluation, async tasks, sensory-safe workspace, and clear written direction) paired with tracked pilot outcomes (`Task completion · Access rating · Approval time`).

### Step 4 — Test Real Workplace Barriers (`Real-World Lab`)
- Select from four real-world barrier scenarios (**ATS & Job Ad Bias**, **Live Panel Freeze**, **Sensory Overload**, and **Vague Manager Pings**) to inspect what fails today versus how NeuroBridge responds.
- Scroll to the **Interactive Response Tester**: pick a quick preset or type your own vague manager message, open-office invite, or exclusionary job ad line, then click **Generate NeuroBridge response** to see the routed agent, flagged barriers, and clear rewrite.

### Step 5 — Inspect the Five Agents (`Fig. 05 · Five Agents`)
- Step through all five stages of the employee journey (`01 Bias Audit` → `02 Interview` → `03 Sensory Setup` → `04 Manager Coach` → `05 Retention`).
- Switch the **Before / After** toggle inside each agent panel—or test the featured Manager Coach toggle turning *"Whenever you get a second."* into *"Review lines 40–80, reply by 3 PM."*

### Step 6 — Try Human-in-the-Loop Safeguards (`Fig. 06 · Safeguards`)
- Interact directly with the **Mock SAP Joule Approval Card** and watch the **Live Governance Pipeline** and **Decision Log** update in real time:
  1. Click **Simulate withdrawing consent** to verify that HR approval is automatically blocked when candidate consent is withdrawn, then restore consent.
  2. Click **Modify** to customize the workspace zone, screen filter, or written task brief preferences.
  3. Click **Approve** for a 1-click HR decision logged to the audit trail.
  4. Click **Reverse decision** to verify full reversibility while preserving the decision log.

### Step 7 — Review SAP Integration & Team (`Fig. 07 · SAP Stack` & `Team`)
- Inspect the **SAP BTP Architecture Blueprint** and integration mapping table (clicking any agent opens its dedicated view in Fig. 05), review the architecture stack and SAP Store subscription scale model, and open **Meet the Team** for team roles.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4 (responsive mobile, tablet, and desktop layouts)
- **Motion & Icons:** `motion/react` (reduced-motion compliant), `lucide-react`
- **Target SAP Integration Layer (Prototype):** SAP BTP, SAP SuccessFactors (Recruiting, Job Requisition, Employee Central), SAP Joule, Talent Intelligence Hub, and SAP Analytics Cloud

---

## Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
