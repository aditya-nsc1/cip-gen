# Auto Change Implementation Plan Generator

## Overview
The Auto Change Implementation Plan Generator is a full-stack application designed to automate the generation of Change Implementation Plans (CIPs) based on user-defined problem statements. This project leverages AI capabilities to enhance the quality and relevance of the generated plans.

## Project Structure
The project is organized into several key components:

- **Backend**: Handles API requests, business logic, and database interactions.
- **Frontend**: Provides a user interface for users to create and view CIPs.
- **AI Worker**: Processes AI-related tasks for generating CIPs.
- **Database**: Manages data storage and retrieval.

## Tech Stack
- **Frontend**: React, TypeScript, Vite
- **Backend**: Node.js, Express, TypeScript, Prisma
- **AI Worker**: Node.js, TypeScript
- **Database**: PostgreSQL (or any other preferred database)
- **Containerization**: Docker
- **Version Control**: Git

## Setup Instructions
1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd auto-cip-generator
   ```

2. **Install Dependencies**
   - For the backend:
     ```bash
     cd backend
     npm install
     ```
   - For the frontend:
     ```bash
     cd frontend
     npm install
     ```
   - For the AI worker:
     ```bash
     cd ai-worker
     npm install
     ```

3. **Environment Variables**
   - Copy the `.env.example` files in both the backend and root directories to `.env` and fill in the necessary values.

4. **Run the Application**
   - Start the backend server:
     ```bash
     cd backend
     npm run dev
     ```
   - Start the frontend:
     ```bash
     cd frontend
     npm run dev
     ```
   - Start the AI worker:
     ```bash
     cd ai-worker
     npm run dev
     ```

5. **Docker Setup**
   - To run the application using Docker, use the following command:
     ```bash
     docker-compose up
     ```

## Usage
- Navigate to the frontend application in your browser to create and view Change Implementation Plans.
- Input a problem statement to generate a CIP using the AI capabilities.

## Contribution Guidelines
- Fork the repository and create a new branch for your feature or bug fix.
- Ensure that your code adheres to the project's coding standards.
- Write tests for any new functionality.
- Submit a pull request with a clear description of your changes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgments
- Special thanks to the contributors and the open-source community for their support and resources.