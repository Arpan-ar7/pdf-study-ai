# pdf-study-ai

`pdf-study-ai` is a web application project for studying and working with PDF-based learning content using an AI-assisted workflow.

## Features

- Upload and manage study materials in a browser-based interface
- Frontend and backend separation for easier development and deployment
- API-driven architecture for handling app logic and data operations
- Authentication-ready backend stack commonly used for protected user flows
- Built with a modern JavaScript toolchain for rapid local development

## Project Structure

- `Frontendd/` — Vite + React frontend
- `Backend/server/` — Node.js + Express backend server

## Setup

### Prerequisites

- Node.js (LTS recommended)
- npm

### 1) Clone and enter the repository

```bash
git clone https://github.com/Arpan-ar7/pdf-study-ai.git
cd pdf-study-ai
```

### 2) Install frontend dependencies

```bash
cd Frontendd
npm install
```

### 3) Install backend dependencies

```bash
cd ../Backend/server
npm install
```

## Run Locally

Open two terminals to run frontend and backend together.

### Start backend

```bash
cd Backend/server
npm run dev
```

(Use `npm start` for non-watch mode.)

### Start frontend

```bash
cd Frontendd
npm run dev
```

Then open the local URL shown by Vite (typically `http://localhost:5173`).

## Build / Lint (Frontend)

```bash
cd Frontendd
npm run build
npm run lint
```

## Contributing / Customization

Contributions and customizations are welcome. You can adapt this project for your own PDF-learning workflows by updating UI components, backend routes, and integration logic to match your requirements.
