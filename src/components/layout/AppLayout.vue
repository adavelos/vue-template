<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const currentPath = computed(() => route.path)
</script>

<template>
  <div class="app-layout">
    <!-- Header -->
    <header class="app-header">
      <div class="header-content">
        <div class="logo-section">
          <img src="/vite.svg" alt="Logo" class="logo" />
          <h1 class="app-title">{{APP_TITLE}}</h1>
        </div>
        <nav class="top-nav">
          <router-link to="/" class="nav-link" :class="{ active: currentPath === '/' }">
            Home
          </router-link>
          <router-link to="/sample" class="nav-link" :class="{ active: currentPath === '/sample' }">
            Sample
          </router-link>
        </nav>
      </div>
    </header>

    <!-- Main content area -->
    <div class="main-container">
      <!-- Sidebar (optional) -->
      <aside class="sidebar">
        <div class="sidebar-content">
          <h3 class="sidebar-title">Navigation</h3>
          <nav class="sidebar-nav">
            <router-link to="/" class="sidebar-link" :class="{ active: currentPath === '/' }">
              <span class="icon">🏠</span>
              Home
            </router-link>
            <router-link to="/sample" class="sidebar-link" :class="{ active: currentPath === '/sample' }">
              <span class="icon">📊</span>
              Sample
            </router-link>
          </nav>
        </div>
      </aside>

      <!-- Content area -->
      <main class="content-area">
        <div class="page-container">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
}

/* Header Styles */
.app-header {
  background-color: var(--secondary-color);
  color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logo {
  height: 40px;
  width: 40px;
}

.app-title {
  font-size: 1.5rem;
  margin: 0;
  font-weight: 600;
}

.top-nav {
  display: flex;
  gap: 2rem;
}

.nav-link {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  padding: 0.5rem 0;
  border-bottom: 2px solid transparent;
}

.nav-link:hover {
  color: white;
}

.nav-link.active {
  color: white;
  border-bottom-color: var(--primary-color);
}

/* Main Container */
.main-container {
  display: flex;
  flex: 1;
  overflow: hidden;
}

/* Sidebar Styles */
.sidebar {
  width: 250px;
  background-color: white;
  border-right: 1px solid var(--border-color);
  overflow-y: auto;
  flex-shrink: 0;
}

.sidebar-content {
  padding: 1.5rem;
}

.sidebar-title {
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  color: #999;
  margin-bottom: 1rem;
  letter-spacing: 0.5px;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  color: #666;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.3s ease;
  font-weight: 500;
}

.sidebar-link:hover {
  background-color: #f5f5f5;
  color: var(--primary-color);
}

.sidebar-link.active {
  background-color: rgba(66, 184, 131, 0.1);
  color: var(--primary-color);
}

.sidebar-link .icon {
  font-size: 1.25rem;
}

/* Content Area */
.content-area {
  flex: 1;
  overflow-y: auto;
  background-color: #f5f5f5;
}

.page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .sidebar {
    display: none;
  }

  .header-content {
    flex-direction: column;
    gap: 1rem;
  }

  .top-nav {
    gap: 1rem;
  }

  .page-container {
    padding: 1rem;
  }
}
</style>
