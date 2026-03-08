# Auto Change Implementation Plan Generator

This project is designed to automate the generation of Change Implementation Plans (CIPs) based on provided problem statements. It utilizes a full-stack architecture with a frontend built in React, a backend using Node.js and Express, and an AI worker for generating the CIPs.

## Table of Contents

- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Setup Instructions](#setup-instructions)
- [Usage](#usage)
- [Contribution Guidelines](#contribution-guidelines)

## Project Structure

```
auto-cip-generator
├── README.md
├── .gitignore
├── docker-compose.yml
├── .env.example
├── package.json
├── tsconfig.base.json
├── scripts
│   ├── dev.sh
│   └── deploy.sh
├── infra
│   ├── Dockerfile
│   └── nginx
│       └── default.conf
├── backend
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   ├── prisma
│   │   └── schema.prisma
│   ├── src
│   │   ├── index.ts
│   │   ├── app.ts
│   │   ├── routes
│   │   │   └── cipRoutes.ts
│   │   ├── controllers
│   │   │   └── cipController.ts
│   │   ├── services
│   │   │   └── cipService.ts
│   │   ├── models
│   │   │   └── changeRequest.ts
│   │   ├── db
│   │   │   └── client.ts
│   │   ├── ai
│   │   │   └── aiAdapter.ts
│   │   ├── utils
│   │   │   └── validators.ts
│   │   └── types
│   │       └── index.ts
│   └── README.md
├── frontend
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── public
│   │   └── index.html
│   ├── src
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── pages
│   │   │   ├── CreateCIP.tsx
│   │   │   └── ViewCIP.tsx
│   │   ├── components
│   │   │   ├── Editor.tsx
│   │   │   └── CIPPreview.tsx
│   │   ├── services
│   │   │   └── api.ts
│   │   ├── hooks
│   │   │   └── useCIP.ts
│   │   └── types
│   │       └── index.ts
│   └── README.md
├── ai-worker
│   ├── package.json
│   ├── tsconfig.json
│   ├── src
│   │   ├── index.ts
│   │   ├── promptTemplates
│   │   │   └── cipTemplate.md
│   │   └── processors
│   │       └── cipGenerator.ts
│   └── README.md
├── db
│   ├── migrations
│   │   └── README.md
│   └── seeds
│       └── seed.sql
├── tests
│   ├── backend
│   │   └── cip.spec.ts
│   ├── frontend
│   │   └── cip.test.tsx
│   └── ai-worker
│       └── generator.spec.ts
└── docs
    ├── architecture.md
    └── api.md
```

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Backend**: Node.js, Express, TypeScript, Prisma
- **AI Worker**: TypeScript
- **Database**: PostgreSQL (or any other relational database)
- **Containerization**: Docker
- **Testing**: Jest, React Testing Library

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd auto-cip-generator
   ```

2. Install dependencies for the backend:
   ```
   cd backend
   npm install
   ```

3. Install dependencies for the frontend:
   ```
   cd frontend
   npm install
   ```

4. Install dependencies for the AI worker:
   ```
   cd ai-worker
   npm install
   ```

5. Set up environment variables:
   - Copy `.env.example` to `.env` in the backend and fill in the required values.

6. Start the development server:
   ```
   cd frontend
   npm run dev
   ```

## Usage

- Navigate to `http://localhost:3000` to access the application.
- Use the Create CIP page to input a problem statement and generate a Change Implementation Plan.
- View the generated CIP on the View CIP page.

## Contribution Guidelines

1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Make your changes and commit them.
4. Push your changes and create a pull request.

Thank you for contributing!