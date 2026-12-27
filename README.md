![Project Logo](./resources/logo.png)

# Dota 2 Shuffler MMR

Application to register 10 players and balance them into two teams based on MMR, minimizing the difference between teams.

## Features
- UI built with HTML, CSS and TailwindCSS.
- Routing and navigation with Angular Router.
- Nginx reverse proxy for dynamic backend routing at runtime.
- Automated build and deployment with Docker, Harbor and GitLab CI/CD (git.bbg.pe) to Kubernetes.
- Dark mode support.

## Environment Setup

1. **Clone the repository**
    ```bash
    git clone https://github.com/luis122448/dota-shuffle-angular.git
    cd dota-shuffle-angular
    ```

2. **Run the bootstrap script**
    ```bash
    ./dev-install.sh
    ```

3. **Start the development server**
    ```bash
    ./dev-init.sh
    ```

## Deployment

The application is deployed from the self-hosted **bbg.pe** platform. GitHub is kept as a public mirror.

| Component | Location |
|-----------|----------|
| Source (CI/CD) | GitLab: https://git.bbg.pe/portfolio/ng-dota-shuffle |
| Mirror | GitHub: https://github.com/luis122448/dota-shuffle-angular |
| Image registry | Harbor: `harbor.bbg.pe/my-portfolio/ng-dota-shuffle` |
| Cluster | Kubernetes `local-ha-admin`, namespace `my-portfolio` (arm64 nodes) |
| Manifests | `k8s-cluster-config/apps/local/my-portfolio/ng-dota-shuffle` (Kustomize) |
| Production URL | https://dota.bbg.pe |
| Development URL | https://dota.test.bbg.pe |

### Pipeline (`.gitlab-ci.yml`)

| Branch | Build | Deploy |
|--------|-------|--------|
| `main` | `harbor.bbg.pe/my-portfolio/ng-dota-shuffle:1.0.<pipeline_iid>` and `:production` | automatic |
| `develop` | `...:1.0.<pipeline_iid>` and `:development` | manual |

CI/CD variables are defined at the **`portfolio` GitLab group** level: `DOCKER_REGISTRY_CLOUD`, `DOCKER_USERNAME_CLOUD`, `DOCKER_PASSWORD_CLOUD`, `DOCKER_PROJECT_CLOUD` (`my-portfolio`), `KUBE_NAMESPACE` (`my-portfolio`) and `KUBE_CONFIG` (base64 kubeconfig of the `gitlab-deployer` ServiceAccount, context `ctx-production`).

1. `build-*` runs `build-release.sh`, which writes `src/environments/version.ts` and pushes the image to Harbor (arm64).
2. `deploy-*` runs `kubectl set image` with the exact version of the pipeline and waits for `kubectl rollout status`.
3. `notify-*` prints the URL to verify.

### Release flow

Push to both remotes so GitLab (which deploys) and GitHub stay in sync:

```bash
git remote add gitlab https://git.bbg.pe/portfolio/ng-dota-shuffle.git   # once
git push origin main
git push gitlab main   # triggers build + deploy
```

### Verify the deployment

```bash
kubectl --context local-ha-admin -n my-portfolio get deploy,pods -l app=ng-dota-shuffle
kubectl --context local-ha-admin -n my-portfolio get deploy ng-dota-shuffle-deployment \
  -o jsonpath='{.spec.template.spec.containers[0].image}'
curl -I https://dota.bbg.pe
```

### Runtime configuration

Nginx serves the Angular build and proxies the metrics backend. The URLs are injected at container start (`entrypoint.sh` + `envsubst`):

| Variable | Used for | Cluster value |
|----------|----------|---------------|
| `API_URL_METRICS` | `/backend-metrics-api` | `http://py-metrics-fastapi-service.my-portfolio.svc.cluster.local:8083/app` |
| `WS_URL_METRICS` | `/backend-metrics-ws` (WebSocket) | same as above |

### Docker Compose (standalone)

1. **Copy and configure environment variables**
    ```bash
    cp .env.example .env
    # Fill in API_URL_METRICS and WS_URL_METRICS
    ```

2. **Run with Docker Compose**
    ```bash
    docker-compose up -d
    ```

## Local Docker Testing

To build and test the Docker image locally using a local registry:

```bash
./dev-deploy.sh
```

## Contributing
Contributions are welcome. Feel free to improve this project, add new features or fix identified issues. To contribute, create a Pull Request or open an Issue.

## License
This project is licensed under the MIT License.
