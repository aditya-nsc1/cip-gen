#!/bin/bash

# This script is used to deploy the application.

# Load environment variables from the .env file
if [ -f .env ]; then
    export $(cat .env | xargs)
fi

# Build the Docker images
docker-compose build

# Run the Docker containers
docker-compose up -d

# Run database migrations
docker-compose exec backend npx prisma migrate deploy

# Optionally, you can run seed scripts if needed
# docker-compose exec backend npx prisma db seed

echo "Deployment completed successfully."