# Backend-only Dockerfile for Railway / container deployments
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
