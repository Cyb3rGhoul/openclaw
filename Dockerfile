# Use Node.js 22 (required for OpenClaw)
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Install system dependencies
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    git \
    curl

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Install OpenClaw globally
RUN npm install -g openclaw

# Copy application code
COPY . .

# Create OpenClaw directory
RUN mkdir -p /tmp/.openclaw

# Set environment variables
ENV NODE_ENV=production
ENV OPENCLAW_HOME=/tmp/.openclaw

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
  CMD curl -f http://localhost:3000/health || exit 1

# Start the application
CMD ["npm", "start"]