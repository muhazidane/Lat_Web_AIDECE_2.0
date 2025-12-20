# ========================
# dY"" Stage 1: Build Stage
# ========================
ARG NODE_VERSION=20
FROM node:${NODE_VERSION}-alpine AS builder

# Set work directory
WORKDIR /app

# Copy only dependencies files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install

# Copy all project files
COPY . .

# Build Next.js (TypeScript, Pages, etc.)
RUN ./node_modules/.bin/next build

# ============================
# dYs? Stage 2: Production Image
# ============================
FROM node:${NODE_VERSION}-alpine AS runner

# Set environment to production
ENV NODE_ENV=production

# Working directory
WORKDIR /app

# Hanya salin produksi build
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/scripts ./scripts

# Expose port Next.js
EXPOSE 3000

# Jalankan app
CMD ["node", "node_modules/next/dist/bin/next", "start"]
