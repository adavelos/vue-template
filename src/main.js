import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import router from './router'

// Import global styles
import './assets/main.css'

const app = createApp(App)

// Register router
app.use(router)

// Mount app
app.mount('#app')
