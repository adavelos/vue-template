# Vue 3 + Vite Template

A modern, production-ready Vue 3 + Vite frontend template with routing, API integration, E2E testing, and Docker support.

## 🏗️ Architecture & Design

### Technology Stack

- **Framework**: Vue 3 with Composition API and `<script setup>`
- **Build Tool**: Vite 7.x for lightning-fast HMR and optimized builds
- **Routing**: Vue Router 4.x with history mode
- **Testing**: Playwright for reliable E2E testing
- **Containerization**: Docker with multi-stage builds and Nginx
- **Styling**: Pure CSS with custom properties (CSS variables)

### Project Structure

```
.
├── public/                 # Static assets served as-is
│   ├── vite.svg           # Favicon
│   └── config.js          # Runtime configuration for Docker
├── src/
│   ├── main.js            # Application entry point
│   ├── App.vue            # Root component
│   ├── router/            # Vue Router configuration
│   │   └── index.js
│   ├── assets/            # Styles and static assets
│   │   ├── base.css       # CSS reset and base styles
│   │   └── main.css       # Global styles and utilities
│   ├── components/        # Vue components
│   │   └── layout/
│   │       └── AppLayout.vue  # Main layout with header/sidebar
│   ├── services/          # API services
│   │   └── sampleService.js   # Example API integration
│   └── views/             # Route pages
│       ├── HomePage.vue
│       └── SamplePage.vue
├── tests/
│   └── e2e/               # Playwright E2E tests
│       ├── home-page.spec.js
│       └── sample-page.spec.js
├── index.html             # HTML entry point
├── vite.config.js         # Vite configuration
├── playwright.config.js   # Playwright configuration
├── Dockerfile             # Production Docker image
├── docker-compose.yml     # Docker Compose setup
├── nginx.conf             # Nginx configuration for production
└── package.json           # Dependencies and scripts
```

### Design Principles

1. **Component Organization**
   - Layout components in `components/layout/`
   - Reusable components in `components/common/`
   - Route-specific pages in `views/`

2. **State Management**
   - Uses Vue 3 Composition API with `ref` and `reactive`
   - No Vuex/Pinia needed for simple apps (add if complexity grows)

3. **API Integration**
   - Services in `src/services/` handle all API calls
   - Generic `apiFetch` wrapper with error handling
   - Environment variables via `import.meta.env.VITE_*`

4. **Styling Strategy**
   - CSS custom properties for theming
   - Scoped styles in components
   - Global utilities in `main.css`
   - No CSS preprocessor (pure CSS is sufficient)

5. **Routing**
   - History mode for clean URLs
   - Route-level code splitting ready (use dynamic imports)
   - Meta fields for page titles

## 🚀 Development Instructions

### Prerequisites

- Node.js >= 18.0.0
- npm or pnpm

### Initial Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your local settings:
   ```env
   VITE_API_BASE_URL=http://localhost:8000/api
   VITE_WS_URL=ws://localhost:8000/ws
   VITE_ENV=development
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   
   Open http://localhost:5173 in your browser.

### Development Workflow

#### Running the Dev Server

```bash
npm run dev
```

The development server features:
- Hot Module Replacement (HMR)
- Instant updates on file changes
- Vue DevTools integration
- Source maps for debugging

#### Building for Production

```bash
npm run build
```

Creates optimized production bundle in `dist/`:
- Minified JavaScript and CSS
- Tree-shaken code
- Optimized assets
- Source maps (optional)

#### Preview Production Build

```bash
npm run preview
```

Serves the production build locally at http://localhost:4173

### Testing

#### Run E2E Tests

```bash
# Run all tests
npm test

# Run in headed mode (see browser)
npm run test:headed

# Open Playwright UI
npm run test:ui

# Debug tests
npm run test:debug
```

#### Writing Tests

Create test files in `tests/e2e/`:

```javascript
import { test, expect } from '@playwright/test'

test('should load page', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
})
```

### Code Style Guidelines

1. **Vue Components**
   - Use `<script setup>` syntax
   - Define props with `defineProps()`
   - Emit events with `defineEmits()`
   - Use Composition API

2. **Naming Conventions**
   - PascalCase for component files: `HomePage.vue`
   - camelCase for JavaScript files: `sampleService.js`
   - kebab-case for CSS classes: `.feature-card`

3. **Import Aliases**
   - Use `@/` for `src/` directory
   - Use `~/` as alternative alias

### Adding New Features

#### Add a New Page

1. Create component in `src/views/`:
   ```vue
   <script setup>
   // Component logic
   </script>

   <template>
     <!-- Template -->
   </template>

   <style scoped>
   /* Styles */
   </style>
   ```

2. Add route in `src/router/index.js`:
   ```javascript
   {
     path: '/new-page',
     name: 'NewPage',
     component: () => import('@/views/NewPage.vue'),
     meta: { title: 'New Page' }
   }
   ```

#### Add a New Service

1. Create service file in `src/services/`:
   ```javascript
   import { apiFetch } from './baseService'

   export async function getData() {
     return apiFetch('/endpoint')
   }
   ```

2. Use in component:
   ```vue
   <script setup>
   import { ref, onMounted } from 'vue'
   import { getData } from '@/services/myService'

   const data = ref(null)

   onMounted(async () => {
     data.value = await getData()
   })
   </script>
   ```

## 🐳 Infrastructure & Deployment

### Local Development (No Docker)

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Access at http://localhost:5173

### Docker Development

#### Build and Run with Docker Compose

```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f frontend

# Stop
docker-compose down
```

Access at http://localhost:3000

#### Environment Variables in Docker

Edit `docker-compose.yml` or create `.env` file:

```env
VITE_API_BASE_URL=http://api.example.com/api
VITE_WS_URL=ws://api.example.com/ws
VITE_ENV=production
```

### Docker Production Deployment

#### Build Docker Image

```bash
docker build -t vue-vite-app:latest .
```

#### Run Container

```bash
docker run -d \
  --name vue-frontend \
  -p 80:80 \
  -e VITE_API_BASE_URL=http://api.example.com/api \
  -e VITE_WS_URL=ws://api.example.com/ws \
  -e VITE_ENV=production \
  vue-vite-app:latest
```

#### Multi-Stage Build Explanation

The Dockerfile uses a two-stage build:

1. **Stage 1 (Builder)**
   - Uses Node.js Alpine image
   - Installs dependencies
   - Builds the application
   - Produces optimized static files

2. **Stage 2 (Production)**
   - Uses Nginx Alpine image
   - Copies built files from stage 1
   - Serves static assets
   - Injects environment variables at runtime

### Kubernetes Deployment

#### Example Deployment YAML

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: vue-frontend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: vue-frontend
  template:
    metadata:
      labels:
        app: vue-frontend
    spec:
      containers:
      - name: frontend
        image: vue-vite-app:latest
        ports:
        - containerPort: 80
        env:
        - name: VITE_API_BASE_URL
          value: "http://api.example.com/api"
        - name: VITE_WS_URL
          value: "ws://api.example.com/ws"
        - name: VITE_ENV
          value: "production"
---
apiVersion: v1
kind: Service
metadata:
  name: vue-frontend
spec:
  selector:
    app: vue-frontend
  ports:
  - port: 80
    targetPort: 80
  type: LoadBalancer
```

### CI/CD Pipeline Example

#### GitHub Actions

```yaml
name: Build and Deploy

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
        
      - name: Build Docker image
        run: docker build -t myregistry/vue-app:${{ github.sha }} .
        
      - name: Push to registry
        run: docker push myregistry/vue-app:${{ github.sha }}
```

### Production Considerations

#### Performance

- Enable gzip compression (configured in nginx.conf)
- Cache static assets with long expiry
- Use CDN for static assets
- Implement lazy loading for routes

#### Security

- Set security headers (X-Frame-Options, CSP, etc.)
- Use HTTPS in production
- Sanitize user inputs
- Keep dependencies updated

#### Monitoring

- Add health check endpoint (`/health`)
- Implement error tracking (Sentry, etc.)
- Monitor performance metrics
- Set up logging and alerts

#### Scaling

- Use load balancer for multiple instances
- Implement caching strategy (Redis, etc.)
- Use CDN for static assets
- Consider server-side rendering (SSR) if needed

## 🔧 Configuration Reference

### Environment Variables

All environment variables must use the `VITE_` prefix:

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:8000/api` |
| `VITE_WS_URL` | WebSocket URL | `ws://localhost:8000/ws` |
| `VITE_ENV` | Environment name | `development` |
| `VITE_ENABLE_DEBUG` | Enable debug mode | `false` |

### Vite Configuration

Key settings in `vite.config.js`:

- **Plugins**: Vue plugin, Vue DevTools
- **Path Aliases**: `@` and `~` point to `src/`
- **Server Port**: 5173 (dev), 4173 (preview)
- **Build Output**: `dist/`

### Playwright Configuration

Key settings in `playwright.config.js`:

- **Test Directory**: `tests/e2e/`
- **Base URL**: `http://localhost:5173`
- **Browsers**: Chromium, Firefox, WebKit
- **Web Server**: Auto-starts dev server before tests
- **Retries**: 2 on CI, 0 locally

## 📚 Common Tasks

### Update Dependencies

```bash
# Check for outdated packages
npm outdated

# Update all dependencies
npm update

# Update specific package
npm install vue@latest
```

### Add a New Package

```bash
npm install package-name
```

### Troubleshooting

#### Port Already in Use

```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

#### Clear Vite Cache

```bash
rm -rf node_modules/.vite
```

#### Clear Playwright Cache

```bash
npx playwright install
```

## 🤝 Contributing

1. Follow the code style guidelines
2. Write tests for new features
3. Update documentation
4. Create pull request with clear description

## 📄 License

MIT License - feel free to use this template for your projects.

---

**Happy coding! 🚀**
