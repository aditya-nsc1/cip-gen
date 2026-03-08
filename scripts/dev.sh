#!/bin/bash

# This script is used to start the development server for the auto-cip-generator project.

# Navigate to the backend directory and start the backend server
cd backend
npm install
npm run dev &

# Navigate to the frontend directory and start the frontend server
cd ../frontend
npm install
npm run dev &

# Wait for both servers to start
wait
