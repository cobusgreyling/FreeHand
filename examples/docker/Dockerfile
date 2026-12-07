# Minimal Freehand image that installs this fork by default.
# Build: docker build -t freehand-fork .
# Override: docker build --build-arg FREEHAND_SPEC=git+https://github.com/microsoft/FreeHand -t freehand .
FROM python:3.12-slim

RUN apt-get update \
 && apt-get install -y --no-install-recommends git curl ca-certificates \
 && rm -rf /var/lib/apt/lists/*

ARG FREEHAND_SPEC=git+https://github.com/cobusgreyling/FreeHand
RUN pip install --no-cache-dir "$FREEHAND_SPEC"

ENV FREEHAND_HOME=/freehand-home
RUN mkdir -p /freehand-home /work && chmod 777 /freehand-home /work
WORKDIR /work
ENTRYPOINT ["freehand"]
