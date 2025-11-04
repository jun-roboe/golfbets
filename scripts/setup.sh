#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "Bootstrapping Golfbets workspace..."

if command -v flutter >/dev/null 2>&1; then
  echo "Running flutter doctor..."
  flutter doctor
else
  echo "Flutter CLI not detected; install inside the devcontainer."
fi

if command -v npm >/dev/null 2>&1; then
  echo "Installing API dependencies..."
  (cd "$ROOT_DIR/api" && npm install)
else
  echo "npm not available; skipping API dependency installation."
fi

echo "Setup complete."
