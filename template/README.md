# Vue 3 + Vite Template System

This directory contains the template system for instantiating Vue 3 + Vite projects with custom parameters.

## 📁 Structure

```
template/
├── make_template.sh           # Main instantiation script
└── project_params.properties  # Template parameters
```

The template system uses placeholders directly in the project files instead of separate template files.

## 🚀 Usage

### 1. Configure Parameters

Edit `project_params.properties` to set your project parameters:

```properties
# Project Basic Information
PROJECT_NAME=my-awesome-app
PROJECT_TITLE=My Awesome App
PROJECT_DESCRIPTION=A modern Vue 3 frontend application
PROJECT_VERSION=1.0.0

# Package Configuration (used in: package.json)
PACKAGE_NAME=my-awesome-app
PACKAGE_DESCRIPTION=A modern Vue 3 frontend application

# Application Configuration (used in: index.html, src/components/layout/AppLayout.vue, src/views/HomePage.vue)
APP_TITLE=My Awesome App
APP_SUBTITLE=A modern frontend development application
HERO_DESCRIPTION=Your app description here

# Docker Configuration (used in: docker-compose.yml)
DOCKER_IMAGE_NAME=my-awesome-app
DOCKER_CONTAINER_NAME=my-awesome-app-frontend
DOCKER_PORT=3000

# API Configuration (used in: .env, .env.example)
API_BASE_URL=http://localhost:8000/api
WS_URL=ws://localhost:8000/ws
ENVIRONMENT=development

# Development Server Configuration (used in: vite.config.js)
DEV_PORT=5173
PREVIEW_PORT=4173
```

### 2. Run Instantiation Script

```bash
cd template
./make_template.sh
```

This will:
- Read parameters from `project_params.properties`
- Substitute `{{VARIABLE_NAME}}` placeholders in all project files
- Update the files in-place with your custom values

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

## 📝 Template Variables

| Variable | Description | Files Used |
|----------|-------------|------------|
| `PROJECT_NAME` | Project name | - |
| `PROJECT_TITLE` | Display title | - |
| `PROJECT_DESCRIPTION` | Project description | - |
| `PROJECT_VERSION` | Version number | `package.json` |
| `PACKAGE_NAME` | NPM package name | `package.json` |
| `PACKAGE_DESCRIPTION` | NPM package description | `package.json` |
| `APP_TITLE` | App title in UI | `index.html`, `src/components/layout/AppLayout.vue`, `src/views/HomePage.vue` |
| `HERO_DESCRIPTION` | Hero section text | `src/views/HomePage.vue` |
| `DOCKER_CONTAINER_NAME` | Docker container name | `docker-compose.yml` |
| `DOCKER_PORT` | Docker port mapping | `docker-compose.yml` |
| `API_BASE_URL` | Backend API URL | `.env`, `.env.example`, `docker-compose.yml` |
| `WS_URL` | WebSocket URL | `.env`, `.env.example`, `docker-compose.yml` |
| `ENVIRONMENT` | Environment name | `.env`, `.env.example`, `docker-compose.yml` |
| `DEV_PORT` | Dev server port | `vite.config.js` |
| `PREVIEW_PORT` | Preview server port | `vite.config.js` |

## 🔧 Customization

### Adding New Template Variables

1. Add the variable to `project_params.properties` with file references in comments
2. Add the placeholder `{{VARIABLE_NAME}}` to the relevant files
3. The instantiation script will automatically substitute all placeholders

### Adding New Files with Placeholders

1. Add placeholders to any project file
2. Add the file path to the instantiation list in `make_template.sh`
3. Run the script to substitute placeholders

## 📋 Example Workflow

```bash
# 1. Edit parameters
vim template/project_params.properties

# 2. Instantiate (updates files in-place)
cd template
./make_template.sh

# 3. Install and run
cd ..
npm install
npm run dev
```

## ⚠️ Important Notes

- The script modifies files in-place - backup important customizations first
- Review generated files after instantiation
- Test the application thoroughly after customization
- Placeholders use the format `{{VARIABLE_NAME}}`

## 🐛 Troubleshooting

### Script Permission Issues
```bash
chmod +x template/make_template.sh
```

### Missing Placeholders
Check that variables are defined in `project_params.properties` and use correct format `{{VARIABLE_NAME}}`

### File Not Found Errors
Ensure the target files exist in the project root directory