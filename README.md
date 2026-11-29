# Dr. John Dave, MD, FACC — Cardiology & Heart Care Website

A responsive React + TypeScript web application for **Dr. John Dave, MD, FACC, FSCAI** and **Beacon Heart & Vascular Institute** (Boston, Massachusetts, USA). Built with Vite, strict TypeScript, custom SVG/CSS cardiac animations, and cross-platform responsive styling.

## Features

- **Navigation & Emergency Strip**: Sticky glassmorphic header with smooth section navigation (`Home`, `About Dr. Dave`, `Heart Health & Care`, `Hospital & Staff`, `Location`, `Contact Us`), mobile drawer menu, and a 911 cardiac emergency notice.
- **Interactive Heart Animations**:
  - **Live Cardiac Simulator**: Animated beating heart and scrolling ECG P-QRS-T waveform with **Resting (68 BPM)**, **Brisk Walk (114 BPM)**, and **AFib Demo (132 BPM)** modes.
  - **Arterial Blood Flow Visualizer**: Interactive animation comparing a **Healthy Coronary Artery** against a **Plaque-Narrowed Artery (CAD)**.
- **Doctor Profile & Achievements**: Experience, Harvard/MGH/Johns Hopkins/Cleveland Clinic education timeline, US board certifications, specializations, and clinical milestones.
- **Heart Health, Diseases & Patient Care**:
  - Cardiovascular vitals benchmarks & **4 Pillars of a Healthy Heart**.
  - Interactive **Safe Cardio Heart Rate Zone Calculator**.
  - Filterable heart disease cards (*Vascular*, *Rhythm*, *Muscle*, *Preventive*, *Structural*).
  - Patient care instructions (*Before Your Visit*, *Pre-Procedure Prep*, *Post-Procedure Recovery*, *Emergency Signs*).
- **Hospital & Multidisciplinary Staff**: Beacon Heart & Vascular Institute services and cardiac care team directory.
- **USA Location & Appointment Request Form**: Boston clinic details, hours, Google Maps link, and consultation request form with confirmation state.

## Tech Stack

- **React 18** + **TypeScript** (`strict: true`)
- **Vite 6**
- **Lucide React** icons
- Modern CSS (`clamp()`, CSS Container Queries, `env(safe-area-inset-*)`, Safari `-webkit-backdrop-filter` & sticky support)

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run TypeScript type checking
npm run typecheck

# Type-check and build production bundle
npm run build
```

## Project Structure

```text
├── public/images/          # Doctor, hospital, and cardiac team images
├── src/
│   ├── components/         # Modular React + TypeScript UI components
│   ├── data/               # Typed cardiology content & clinical data
│   ├── App.tsx             # Root application layout
│   ├── App.css             # Responsive layout & component styles
│   ├── index.css           # Design tokens, animations & base styles
│   └── main.tsx            # Entry point
├── index.html
├── package.json
└── tsconfig.json
```

Sample:
<img width="1465" height="832" alt="DrWebpage" src="https://github.com/user-attachments/assets/c6a760c1-aa57-4dfd-8ab0-fbf071c2012b" />
