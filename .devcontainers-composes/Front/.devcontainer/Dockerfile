FROM mcr.microsoft.com/devcontainers/base:bookworm
ENV JUST_VERSION=1.40.0
RUN apt-get update \
    && apt-get install -y \
    libwebkit2gtk-4.1-dev \
    libssl-dev libgtk-3-dev \
    libsoup-3.0-dev \
    libayatana-appindicator3-dev \
    librsvg2-dev \
    direnv \
    zip \
    unzip \
    && apt-get clean -y && rm -rf /var/lib/apt/lists/* 

# justを個別にバイナリインストール

 RUN curl -L "https://github.com/casey/just/releases/download/${JUST_VERSION}/just-${JUST_VERSION}-x86_64-unknown-linux-musl.tar.gz" \
     -o just.tar.gz \
    && mkdir /tmp/just-bin \
    && tar -xzf just.tar.gz -C /tmp/just-bin \
    && mv /tmp/just-bin/just /usr/local/bin/just \
    && chmod +x /usr/local/bin/just \
    && rm -rf just.tar.gz /tmp/just-bin