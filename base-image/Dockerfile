FROM ubuntu:22.04

RUN apt update && apt install -y \
    git curl vim build-essential

# Install Node.js
RUN curl -fsSL https://deb.nodesource.com/setup_18.x | bash - \
    && apt install -y nodejs

WORKDIR /workspace