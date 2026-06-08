FROM node:22-bookworm-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends zsh bash git curl openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

RUN corepack enable

WORKDIR /workspace
