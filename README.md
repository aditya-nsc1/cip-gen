# Auto Change Implementation Plan Generator

This project is designed to automate the generation of Change Implementation Plans (CIPs) based on provided problem statements. It leverages AI to create structured and comprehensive plans that can be used in various organizational contexts.

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Setup Instructions](#setup-instructions)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)

## Project Overview

The Auto Change Implementation Plan Generator is a full-stack application that consists of a backend service, a frontend interface, and an AI worker that processes the input to generate the CIPs. The system is designed to be modular, allowing for easy updates and maintenance.

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Backend**: Node.js, Express, TypeScript, Prisma
- **AI Worker**: Node.js, TypeScript
- **Database**: PostgreSQL
- **Containerization**: Docker
- **Testing**: Jest, React Testing Library
- **Deployment**: Docker Compose

## Folder Structure

The project follows a structured folder organization:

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

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd auto-cip-generator
   ```

2. Install dependencies for the backend, frontend, and AI worker:
   ```
   cd backend
   npm install
   cd ../frontend
   npm install
   cd ../ai-worker
   npm install
   ```

3. Set up the environment variables:
   - Copy `.env.example` to `.env` in each service directory and fill in the required values.

4. Run the application using Docker Compose:
   ```
   docker-compose up --build
   ```

## Usage

- Access the frontend application at `http://localhost:3000`.
- Use the provided forms to create and view Change Implementation Plans.

## Contributing

Contributions are welcome! Please follow these steps to contribute:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/YourFeature`).
3. Make your changes and commit them (`git commit -m 'Add some feature'`).
4. Push to the branch (`git push origin feature/YourFeature`).
5. Open a pull request.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.