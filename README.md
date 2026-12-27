<p align="center">
  <img src="./resources/logo.png" alt="Dota Shuffle" width="96">
</p>

<h1 align="center">Dota Shuffle · Web App</h1>

<p align="center">
  Angular app that registers 10 Dota 2 players and splits them into two teams with the smallest possible MMR gap.
</p>

<p align="center">
  <a href="https://dota.bbg.pe"><img src="https://img.shields.io/badge/live_demo-dota.bbg.pe-2ea44f?style=flat-square" alt="Live demo"></a>
  <img src="https://img.shields.io/badge/Angular-17-DD0031?style=flat-square&logo=angular&logoColor=white" alt="Angular 17">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3">
  <img src="https://img.shields.io/badge/TypeScript-5.4-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.4">
  <img src="https://img.shields.io/badge/nginx-alpine-009639?style=flat-square&logo=nginx&logoColor=white" alt="nginx">
</p>

> **Live demo:** <https://dota.bbg.pe>

## About

Dota Shuffle is a small portfolio app for organizing inhouse Dota 2 matches. You enter ten players with their MMR, and
the app tries every possible 5 vs 5 split and picks the one where the two teams' total MMR is closest. The player
list is kept in the browser (`localStorage`), so no account or backend is needed to use the balancer.

The app also reports anonymous usage counters (visits, shuffles, total MMR shuffled) to the
[Metrics API](https://github.com/luis122448/metrics-fastapi) and shows them live over a WebSocket.

```mermaid
flowchart LR
    browser([Browser]) -->|HTTPS| web[nginx + Angular 17<br/>dota-shuffle-angular]
    web -->|"/backend-metrics-api"| api[FastAPI<br/>metrics-fastapi]
    web -->|"/backend-metrics-ws (WebSocket)"| api
    api --> db[(SQLite)]
    classDef current fill:#2563eb,stroke:#1e40af,color:#fff
    class web current
```

## Features

- **Player list**: add, edit and delete players (name and MMR). Each player gets the matching Dota 2 rank medal.
  The list is saved in `localStorage`, and ten sample players are loaded whenever the saved list is empty.
- **Balanced shuffle**: with ten players registered, it evaluates every combination and assigns the split with the
  smallest MMR difference. Pressing shuffle again cycles through the best, second-best and third-best splits.
- **Lock and unlock teams**: unlock to drag and drop players between teams (Angular CDK), then lock again to shuffle
  the remaining players around them. The MMR totals and the difference are recalculated on every change.
- **Highest MMR marker** on each team.
- **Screenshot of the teams**: download it as an image or copy it to the clipboard (ngx-capture).
- **Live metrics panel** ("Transformation by the numbers") fed by the Metrics API WebSocket.
- **Light and dark themes**, a changelog dialog, credits and a Discord invite dialog.

## Tech stack

| Area | Technology |
|------|------------|
| Framework | Angular 17.3, RxJS 7.8, TypeScript 5.4 |
| UI | Tailwind CSS 3, Flowbite, Angular CDK (drag and drop, dialogs), Font Awesome |
| Extras | ngx-capture (screenshots), ngx-cookie-service |
| Serving | nginx (alpine) with a runtime-templated proxy to the Metrics API |
| Build | Node 22, multi-stage Docker image |

## Getting started locally

**Prerequisites:** Node.js 22. The [Metrics API](https://github.com/luis122448/metrics-fastapi) on
`http://localhost:8000` is optional: without it the balancer still works, only the metrics panel stays empty.

```bash
git clone https://github.com/luis122448/dota-shuffle-angular.git
cd dota-shuffle-angular
npm ci
npm start            # ng serve on http://localhost:4200
```

The helper scripts do the same: `./dev-install.sh` installs Node 22 through NVM, the Angular CLI and the
dependencies, and `./dev-init.sh` starts `ng serve`.

In development the app calls `http://localhost:8000` and `ws://localhost:8000` directly
(`src/environments/environment.development.ts`). The production build calls the relative paths
`/backend-metrics-api` and `/backend-metrics-ws`, which nginx proxies.

Production build: `npm run build` (output in `dist/dota-shuffle-angular/browser`).

### Docker

```bash
docker build -t dota-shuffle-angular .
docker run --rm -p 4203:80 \
  -e API_URL_METRICS=http://<backend-host>:8083/app \
  -e WS_URL_METRICS=http://<backend-host>:8083/app \
  dota-shuffle-angular
```

Or with Docker Compose, which reads the same variables from `.env` and publishes port `4203`:

```bash
cp .env.example .env   # fill in API_URL_METRICS and WS_URL_METRICS
docker compose up -d
```

`./dev-deploy.sh` builds the image with `build-release.sh`, pushes it to a local registry on `localhost:5000` and runs it
on port `4203`, pointing at `http://host.docker.internal:8000` by default.

## Configuration

The container's `entrypoint.sh` renders `nginx/conf.d/default.conf.template` with `envsubst` at startup.

| Variable | Description | Example |
|----------|-------------|---------|
| `API_URL_METRICS` | Metrics API base URL. nginx proxies `/backend-metrics-api` to it | `http://<backend-host>:8083/app` |
| `WS_URL_METRICS` | Metrics API base URL for the WebSocket. nginx proxies `/backend-metrics-ws` to it with the upgrade headers | `http://<backend-host>:8083/app` |

## CI/CD and deployment

The app is built and deployed from a self-hosted GitLab instance. GitHub holds the same history as a public mirror.

The pipeline (`.gitlab-ci.yml`) has three stages:

| Branch | Build | Deploy |
|--------|-------|--------|
| `main` | `build-release.sh` builds an arm64 image tagged `1.0.<pipeline>` and `production`, and pushes it to a private registry | automatic: `kubectl set image` and `kubectl rollout status` on Kubernetes |
| `develop` | same, tagged `development` | manual |

`build-release.sh` also writes the version and build date into `src/environments/version.ts`. Registry credentials,
the target namespace and the kubeconfig come from GitLab CI/CD variables and are never stored in the repository.
In production the app is served at <https://dota.bbg.pe>.

## Related repositories

| Repository | Role | Stack |
|------------|------|-------|
| [dota-shuffle-angular](https://github.com/luis122448/dota-shuffle-angular) | Team balancer web app ([dota.bbg.pe](https://dota.bbg.pe)) | Angular 17 · Tailwind CSS |
| [metrics-fastapi](https://github.com/luis122448/metrics-fastapi) | Usage metrics API used by this app ([metrics.bbg.pe/docs](https://metrics.bbg.pe/docs)) | FastAPI · SQLite |

Both are part of the portfolio at [bbg.pe](https://bbg.pe).

## Author

**Luis Antonio Calvo Quispe** · BBG Software

- Portal: <https://bbg.pe>
- GitHub: [@luis122448](https://github.com/luis122448)
