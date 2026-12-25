# Componentes Conexas

An interactive web application for creating, visualizing, and analyzing directed graphs to identify their strongly connected components using the path matrix.

**Live Application:** https://spygil312.github.io/ComponentesConexas/

## Features

- Create directed graphs manually or randomly.
- Visualize and edit adjacency matrices.
- Calculate the path matrix.
- Identify strongly connected components step by step.
- Visualize the algorithm's process and results.
- Drag and reposition graph nodes interactively.
- User registration and authentication.
- Secure graph storage for authenticated users.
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
- PostgreSQL
- JWT
- bcrypt

## Project Structure

```text
ComponentesConexas/
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── backend/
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
git clone https://github.com/spygil312/ComponentesConexas.git
cd ComponentesConexas
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder and add your environment variables:

```env
DATABASE_URL="your_neon_connection_string"
JWT_SECRET="your_secret_key"
```

Then run:

```bash
npm run dev
```

### 3. Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```