<script setup>
</script>

<template>
  <div class="home-page">
    <div class="hero">
      <img src="/vite.svg" alt="Vite Logo" class="hero-logo" />
      <h1>Welcome to {{APP_TITLE}}</h1>
      <p class="hero-subtitle">
        {{HERO_DESCRIPTION}}
      </p>
    </div>

    <div class="features">
      <div class="card feature-card">
        <h3>⚡ Lightning Fast</h3>
        <p>Powered by Vite for instant hot module replacement and optimized builds</p>
      </div>
      
      <div class="card feature-card">
        <h3>🎯 Vue 3 Composition API</h3>
        <p>Modern reactive programming with the Composition API and script setup</p>
      </div>
      
      <div class="card feature-card">
        <h3>🧪 E2E Testing</h3>
        <p>Playwright integration for reliable end-to-end testing</p>
      </div>
      
      <div class="card feature-card">
        <h3>🐳 Docker Ready</h3>
        <p>Production-ready Dockerfile and docker-compose configuration</p>
      </div>
    </div>

    <div class="quick-start">
      <div class="card">
        <h2>Quick Start</h2>
        <div class="code-block">
          <pre><code>npm install
npm run dev</code></pre>
        </div>
        <p class="text-center mt-3">
          <router-link to="/sample" class="btn btn-primary">
            View Sample Page
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  max-width: 1000px;
  margin: 0 auto;
}

.hero {
  text-align: center;
  padding: 3rem 0;
}

.hero-logo {
  width: 120px;
  height: 120px;
  margin-bottom: 2rem;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

.hero h1 {
  font-size: 3rem;
  color: var(--secondary-color);
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
}

.feature-card {
  text-align: center;
  transition: transform 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-card h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--secondary-color);
}

.feature-card p {
  color: #666;
  margin: 0;
}

.quick-start {
  margin: 3rem 0;
}

.quick-start h2 {
  text-align: center;
  color: var(--secondary-color);
}

.code-block {
  background-color: #f8f8f8;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  padding: 1.5rem;
  margin: 1.5rem 0;
}

.code-block pre {
  margin: 0;
  font-family: 'Courier New', monospace;
  font-size: 1rem;
  line-height: 1.5;
}

.code-block code {
  color: var(--secondary-color);
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2rem;
  }

  .hero-subtitle {
    font-size: 1rem;
  }

  .features {
    grid-template-columns: 1fr;
  }
}
</style>
