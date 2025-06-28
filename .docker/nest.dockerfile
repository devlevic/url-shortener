FROM node:22.17-slim

WORKDIR /app

RUN apt-get update && \
    apt-get install -y procps && \
    rm -rf /var/lib/apt/lists/*

# PNPM
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable

COPY package*.json ./
RUN pnpm install

COPY . .

RUN pnpm install -g @nestjs/cli

RUN chown -R node:node /app
RUN mkdir -p ./.pnpm-store && chown -R node:node ./.pnpm-store

USER node

CMD ["pnpm", "run", "start:dev"]
