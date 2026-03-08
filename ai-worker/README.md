# AI Worker README

# AI Worker for Automatic Change Implementation Plan Generator

## Overview

The AI Worker is a crucial component of the Automatic Change Implementation Plan (CIP) Generator system. It is responsible for generating change implementation plans based on provided problem statements using AI-driven techniques.

## Project Structure

The AI Worker project is structured as follows:

- **src/**: Contains the source code for the AI Worker.
  - **index.ts**: Entry point for the AI Worker application.
  - **promptTemplates/**: Contains templates used for generating change implementation plans.
    - **cipTemplate.md**: Template for the Change Implementation Plan.
  - **processors/**: Contains the logic for generating the Change Implementation Plan.
    - **cipGenerator.ts**: Class responsible for generating the Change Implementation Plan using AI.

## Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd auto-cip-generator/ai-worker
   ```

2. **Install Dependencies**
   Make sure you have Node.js installed. Then run:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file based on the `.env.example` provided in the root directory and fill in the required values.

4. **Run the AI Worker**
   To start the AI Worker, run:
   ```bash
   npm start
   ```

## Usage

The AI Worker listens for requests to generate change implementation plans. It processes the input problem statement and returns a structured change implementation plan based on the defined template.

## Contribution Guidelines

1. **Fork the Repository**
   Create your own fork of the repository.

2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/YourFeature
   ```

3. **Commit Your Changes**
   ```bash
   git commit -m "Add some feature"
   ```

4. **Push to the Branch**
   ```bash
   git push origin feature/YourFeature
   ```

5. **Open a Pull Request**
   Submit a pull request to the main repository for review.

## License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.