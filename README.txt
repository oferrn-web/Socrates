Socrates MVP

Overview
Socrates is a static frontend-only React + Vite MVP for a Hebrew RTL pedagogical assistant.
It helps teachers move through a visual lesson-planning wizard and generate four local outputs:

- Optimized AI-ready prompt
- Pedagogical suggestions
- Lesson risk detector
- Pre-lesson checklist

This MVP does not include:

- Backend
- Database
- Authentication
- API calls
- Saved sessions

Core Product Direction
The app is designed for Hebrew-speaking teachers, especially users with low or medium technological confidence.
The experience is built around:

- Full Hebrew RTL interface
- Large visual cards
- Wizard-style step-by-step flow
- Minimal typing where possible
- Calm, accessible, mobile-friendly UI

Tech Stack

- React
- Vite
- CSS

Project Structure

- index.html
  Application HTML entry point with Hebrew RTL setup.

- src/main.jsx
  React app bootstrap and global RTL initialization.

- src/App.jsx
  Main wizard flow, form state, local output generation, and copy-to-clipboard logic.

- src/App.css
  Component-level layout and visual styling for the wizard and results area.

- src/index.css
  Global styles, theme variables, typography, and base RTL behavior.

Main Flow

1. Welcome screen
2. Lesson objective
3. Grade, population, lesson duration
4. Subject and teaching strategy
5. Classroom energy
6. Assessment style
7. Specific considerations and constraints
8. Output language
9. Local generation of results

Generated Outputs

1. Optimized prompt
   Built locally from the user selections and intended for paste into ChatGPT, Claude, or Gemini.

2. Pedagogical suggestions
   Short teaching recommendations based on selected context and learner needs.

3. Lesson risks
   Warnings about overload, timing, constraints, or planning gaps.

4. Pre-lesson checklist
   Quick readiness checklist before teaching the lesson.

Local Development

Install dependencies:
npm install

Start development server:
npm run dev

Create production build:
npm run build

Run lint:
npm run lint

Notes for Windows PowerShell
If PowerShell blocks npm scripts because of execution policy, run:

"C:\Program Files\nodejs\npm.cmd" run dev
"C:\Program Files\nodejs\npm.cmd" run build
"C:\Program Files\nodejs\npm.cmd" run lint

Deployment
This MVP is suitable for static deployment platforms such as Cloudflare Pages.

Status
Current version is the first frontend MVP focused on validating:

- Workflow clarity
- Usability for teachers
- Quality of locally generated prompt structure
- Overall pedagogical usefulness
