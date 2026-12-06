# CropWise AI

CropWise AI is a farming-support application concept designed to bring crop information and practical farm tools into one place. The interface is built around a simple idea: make useful agricultural workflows accessible from a phone, in both Hindi and English.

The current repository contains the TypeScript frontend and its application routes. Treat it as an actively developed prototype; connect and validate the relevant data services before relying on it in a real farming workflow.

## What the application covers

- **Crop scanning flow** — select a crop and capture or upload a plant image as the starting point for a diagnosis workflow.
- **Farm dashboard** — view farm-related tasks, notifications, recent scans and key information in one place.
- **Weather and risk views** — dedicated screens for weather information and crop-risk context.
- **Farm planning** — pages for crop timelines, expenses, cost-benefit analysis and yield information.
- **Market and schemes** — navigation for market information and agricultural schemes.
- **Community** — community views, including a map-oriented page.
- **Hindi and English** — language selection and bilingual interface copy.

These are application areas represented in the source. Availability and accuracy of live data, diagnosis results and external services depend on the integrations configured for a given build.

## Technology

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite
- Tailwind CSS 4
- Radix UI components
- TanStack Query
- Lucide icons

The project uses a frontend-oriented package setup. Review the service adapters and environment configuration before deploying it with live user data.

## Getting started

### Requirements

- Node.js
- npm (a `package-lock.json` is included)

### Install dependencies

~~~bash
npm install
~~~

### Start the development server

~~~bash
npm run dev
~~~

### Production build

~~~bash
npm run build
npm run preview
~~~

### Code quality

~~~bash
npm run lint
~~~

## Project layout

~~~text
src/
├── components/   # Shared interface components
├── data/         # Application data and static content
├── hooks/        # Reusable React hooks
├── lib/          # Shared state, language and utility modules
└── routes/       # Application screens and route definitions
~~~

## Development notes

- Keep user-facing copy available in both supported languages.
- Document any external API, model provider or data source added to the application.
- Do not commit API keys or private credentials. Use environment variables for local configuration.
- Verify diagnosis and recommendation workflows with appropriate agricultural data before presenting them as production-ready advice.

## Project status

The repository is under active development. Screens and route structure are present; integrations, deployment configuration and end-to-end behaviour should be verified against the latest source before release.

## License

No open-source license is currently specified. All rights remain with the repository owner unless a license is added.
