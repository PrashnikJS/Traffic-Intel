# Traffic Intel Platform

A modern, real-time emergency-response command center dashboard built with React, Vite, and Tailwind CSS. The platform visualizes incident locations, their potential blast impact zones, and actionable response measures on an interactive map.

## Key Features

- **Geospatial Visualization**: Real-time rendering of incident markers on a dark-themed map using Leaflet.
- **Concentric Blast Radii**: Advanced visualization of Critical (Red, pulsing), Warning (Yellow), and Monitoring (Green) zones with varying transparencies.
- **Dynamic Dashboard**: Live animated widgets tracking Active Incidents, Critical Alerts, Population at Risk, and Deployed Response Teams.
- **Interactive Details Drawer**: A side-panel containing precise risk assessments, recommended manpower deployment, barricade requirements, and dynamic timelines of the incident life-cycle.
- **Mock Data Engine**: A robust, client-side data generator that ensures rich data sets (High/Medium/Low severities) without requiring an active backend connection.

## Tech Stack

### Frontend
- **React 18** (Bootstrapped with Vite)
- **TypeScript**
- **Tailwind CSS v4** (Custom cyber/neon aesthetic)
- **Framer Motion** (Smooth transitions & drawer animations)
- **React Leaflet** (Map layers and interactive markers)
- **Zustand** (Global state management)
- **Lucide React** (Consistent iconography)

### Backend (Optional)
- **Python / FastAPI**
- **Pandas & Scikit-Learn** (For ML severity prediction)
- **Uvicorn** (ASGI server)

## Getting Started

### 1. Prerequisites
- **Node.js** (v18+ recommended)
- **Python 3.10+** (Only required if running the ML API)

### 2. Frontend Setup
Navigate to the UI directory, install dependencies, and start the development server:

```bash
cd ui
npm install
npm run dev
```

The application will be available at `http://localhost:5173/`. 
*Note: The frontend operates completely on the robust local mock data generator by default, allowing UI developers to work without backend dependencies.*

### 3. Backend Setup (Optional)
If you wish to switch from the Mock Data engine to the live ML Backend, you will need to start the FastAPI server:

```bash
cd tools
pip install -r requirements.txt # Make sure FastAPI, Uvicorn, Pandas, and Joblib are installed
python api.py
```
The API runs on `http://localhost:8000`. You will then need to update `fetchIncidentsFromAPI` in `ui/src/mockDataService.ts` to utilize the live endpoint.

## Project Structure
```text
├── architecture/       # Technical SOPs and architecture guidelines
├── tools/              # Python scripts and FastAPI backend (api.py)
├── ui/                 # React frontend application
│   ├── src/
│   │   ├── components/ # Modular UI components (Sidebar, MapArea, IncidentDrawer)
│   │   ├── store/      # Zustand state management
│   │   ├── types/      # TypeScript interfaces
│   │   └── ...
├── .tmp/               # Temporary intermediates and scratchpad
├── claude.md           # Project Map & State Tracking
├── gemini.md           # Data schemas and Project Protocol
└── findings.md         # Research, discoveries, and constraints
```

## Contributing
This project enforces a modular architecture. When developing:
- Isolate complex state into the `Zustand` store.
- Use `framer-motion` for meaningful micro-animations, avoiding overwhelming effects.
- Maintain the exact color scheme tokens defined in `index.css`.
- Ensure mobile responsiveness for field-agent accessibility.
