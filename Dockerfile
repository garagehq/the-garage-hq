# .dockerignore
node_modules
npm-debug.log
.git
.gitignore
.next
.env
.env.local
.env.development.local
.env.test.local
.env.production.local
Dockerfile
docker-compose.yml
README.md
*.md
.vscode
.idea
*.log
coverage
.nyc_output

FROM node:20-slim

WORKDIR /app

# Install build essentials and git for potential native dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    git \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

# Copy package files first to leverage Docker cache
COPY package.json yarn.lock ./

# Install dependencies
# Using yarn as per the project scripts, but ensuring it's installed
RUN npm install -g yarn && yarn install --frozen-lockfile

# Copy source code
COPY . .

# Expose the development port
EXPOSE 3000

# Set environment variables for Next.js if necessary, though dev mode handles most
ENV NODE_ENV development

# Start the development server
CMD ["yarn", "dev"]