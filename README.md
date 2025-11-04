# Golfbets

Cross-platform Flutter app for tracking golf wagers with friends. The project uses a Flutter client and a lightweight Node.js/Express API backed by MongoDB Atlas.

## Project layout

- `app/` – Flutter client (run `flutter create .` inside the devcontainer to scaffold).
- `api/` – Node.js service layer that exposes REST endpoints for games, wagers, and leaderboards.
- `.devcontainer/` – Development container configuration with Flutter, Node.js, and MongoDB tools preinstalled.
- `scripts/` – Utility scripts for development and CI.

## Getting started

1. Install the [Dev Containers extension](https://code.visualstudio.com/docs/devcontainers/containers) (or run `devcontainer up` via CLI).
2. Open the repository in the container – the initial setup installs Flutter, Node.js, and MongoDB CLI tools.
3. Inside the container, scaffold the Flutter client:
   ```bash
   cd app
   flutter create .
   ```
4. Install API dependencies:
   ```bash
   cd api
   npm install
   ```

## Next steps

- Define shared models for players, rounds, and wagers in both client and API.
- Implement authentication (e.g., Auth0 or Firebase) and link users to rounds.
- Build real-time updates for live scorecards (consider MongoDB change streams or WebSocket gateway).
- Add automated tests (Flutter widget tests and API integration tests).
