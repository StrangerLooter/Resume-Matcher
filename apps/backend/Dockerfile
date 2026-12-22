# Backend-only Dockerfile for Render / Railway / container deployments
# Includes system Chromium + CJK fonts for headless PDF export (app/pdf.py).
FROM python:3.14-slim-bookworm

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    IN_CONTAINER=1 \
    HOST=0.0.0.0 \
    PORT=8000

RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates \
    curl \
    libnss3 \
    libnspr4 \
    libatk1.0-0 \
    libatk-bridge2.0-0 \
    libcups2 \
    libdrm2 \
    libxkbcommon0 \
    libxcomposite1 \
    libxdamage1 \
    libxfixes3 \
    libxrandr2 \
    libgbm1 \
    libasound2 \
    libpango-1.0-0 \
    libcairo2 \
    libatspi2.0-0 \
    libgtk-3-0 \
    chromium \
    fonts-noto-cjk \
    && chromium --version \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app/backend

COPY pyproject.toml requirements-lock.txt ./
RUN pip install --no-cache-dir --require-hashes --no-deps -r requirements-lock.txt \
    && pip check

COPY app ./app
RUN pip install --no-cache-dir --no-deps --no-build-isolation . \
    && pip check \
    && mkdir -p /app/backend/data

EXPOSE 8000

CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
