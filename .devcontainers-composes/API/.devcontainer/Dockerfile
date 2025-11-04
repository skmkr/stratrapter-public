
FROM mcr.microsoft.com/devcontainers/base:bookworm
ENV JUST_VERSION=1.40.0

# 必要パッケージをインストール
RUN apt-get update && apt-get install -y \
    build-essential \
    libpq-dev \
    curl \
    git \
    dnsutils \
    openssl \
    libssl-dev \
    pkg-config \
    direnv \
    zip \
    unzip \
    gdal-bin \
    libgdal-dev \
    proj-bin \
    libproj-dev \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# justを個別にバイナリインストール
RUN curl -L "https://github.com/casey/just/releases/download/${JUST_VERSION}/just-${JUST_VERSION}-x86_64-unknown-linux-musl.tar.gz" \
-o just.tar.gz \
&& mkdir /tmp/just-bin \
&& tar -xzf just.tar.gz -C /tmp/just-bin \
&& mv /tmp/just-bin/just /usr/local/bin/just \
&& chmod +x /usr/local/bin/just \
&& rm -rf just.tar.gz /tmp/just-bin