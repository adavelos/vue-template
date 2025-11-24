// Runtime configuration that can be updated at deploy time
// This file can be modified by environment variable substitution in Docker/Kubernetes
window.__APP_CONFIG__ = {
  apiBaseUrl: '${VITE_API_BASE_URL}',
  wsUrl: '${VITE_WS_URL}',
  env: '${VITE_ENV}'
}
