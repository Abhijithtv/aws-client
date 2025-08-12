# =========================
# Stage 1: Base environment
# =========================
FROM ubuntu:22.04

# Set build arguments for easy version updates
ARG NODE_VERSION=16.14.0
ARG ANGULAR_CLI_VERSION=16.2.3

# Install dependencies, Node.js, and Angular CLI in one step
RUN apt-get update && \
    apt-get install -y curl xz-utils && \
    curl -O https://nodejs.org/dist/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-x64.tar.xz && \
    tar -xJf node-v${NODE_VERSION}-linux-x64.tar.xz -C /usr/local --strip-components=1 && \
    rm node-v${NODE_VERSION}-linux-x64.tar.xz && \
    npm install -g @angular/cli@${ANGULAR_CLI_VERSION} && \
    apt-get clean && rm -rf /var/lib/apt/lists/*

# Verify node and npm
RUN node -v && npm -v && ng version

# =========================
# Stage 2: Application
# =========================
WORKDIR /app

# Copy only package.json first to leverage caching
COPY /package*.json ./

# Install app dependencies
RUN npm install

# Now copy the rest of the application
COPY . .

# Expose Angular's default port
EXPOSE 4200

# Default command
CMD ["ng", "serve", "--host", "0.0.0.0"]
