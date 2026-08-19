# Multi-stage Docker build for SIH 2026 Rust Backend
FROM rust:1.80-alpine AS builder

RUN apk add --no-cache musl-dev pkgconfig openssl-dev

WORKDIR /app

# Cache dependencies
COPY Cargo.toml Cargo.lock ./
RUN mkdir src && echo "fn main() {}" > src/main.rs
RUN cargo build --release
RUN rm -rf src

# Copy source code, migrations and compile binary
COPY migrations ./migrations
COPY src ./src
RUN touch src/main.rs && cargo build --release

# Production Runtime
FROM alpine:3.20 AS runner

RUN apk add --no-cache ca-certificates libgcc libssl3

WORKDIR /app

COPY --from=builder /app/target/release/sih-backend /app/sih-backend

ENV HOST=0.0.0.0
ENV PORT=8088
ENV UPLOAD_DIR=/app/uploads

RUN mkdir -p /app/uploads

EXPOSE 8088

CMD ["/app/sih-backend"]
