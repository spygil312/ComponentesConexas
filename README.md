# Componentes Conexas

An interactive web application for creating, visualizing, and analyzing directed graphs to identify their strongly connected components using the path matrix.

## Features

- Create directed graphs manually or randomly.
- Visualize and edit adjacency matrices.
- Calculate the path matrix.
- Identify strongly connected components step by step.
- Visualize the algorithm's process and results.
- Save, retrieve, and delete graphs.
- Switch between light and dark themes.

## Technologies

**Frontend**
- React
- TypeScript
- Vite
- HTML
- CSS

**Backend**
- Node.js
- Express
- TypeScript
- SQLite
- better-sqlite3

## Project Structure

```text
ComponentesConexas/
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── backend/
│   ├── data/
│   ├── src/
│   ├── package-lock.json
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd ComponentesConexas
```

### 2. Start the backend

```bash
cd backend
npm install
npm run dev
```

The backend runs at:

`http://localhost:3000`

### 3. Start the frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Vite will provide the local application URL, like:

`http://localhost:5173`