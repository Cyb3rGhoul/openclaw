# Use Node.js 22 (required for OpenClaw) - Using debian instead of alpine
FROM node:22

# Set working directory
WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    python3 \
    make \
    g++ \
    git \
    curl \
    cmake \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Copy package files
COPY package*.json ./

# Install dependencies with legacy peer deps to avoid conflicts
RUN npm install --legacy-peer-deps

# Install OpenClaw globally with legacy peer deps
RUN npm install -g openclaw --legacy-peer-deps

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