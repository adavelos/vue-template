<script setup>
import { ref, onMounted } from 'vue'
import { getSampleData, getItems } from '@/services/sampleService'

const loading = ref(false)
const error = ref(null)
const sampleData = ref(null)
const items = ref([])

async function loadData() {
  loading.value = true
  error.value = null

  try {
    // Load sample data
    const data = await getSampleData()
    sampleData.value = data

    // Load items
    const itemsData = await getItems()
    items.value = itemsData
  } catch (err) {
    error.value = err.message || 'Failed to load data'
    console.error('Error loading data:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadData()
})
</script>

<template>
  <div class="sample-page">
    <h1>Sample Page</h1>
    <p>This page demonstrates API integration with loading and error states.</p>

    <!-- Loading State -->
    <div v-if="loading" class="loading-container">
      <div class="spinner"></div>
      <p>Loading data...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="alert alert-error">
      <strong>Error:</strong> {{ error }}
      <button @click="loadData" class="btn btn-outline mt-2">Retry</button>
    </div>

    <!-- Data Display -->
    <div v-else>
      <!-- Sample Data Section -->
      <div class="card mb-4" v-if="sampleData">
        <h2 class="card-title">Sample Data</h2>
        <div class="card-content">
          <pre>{{ JSON.stringify(sampleData, null, 2) }}</pre>
        </div>
      </div>

      <!-- Items List Section -->
      <div class="card">
        <h2 class="card-title">Items List</h2>
        
        <div v-if="items.length === 0" class="empty-state">
          <p>No items found.</p>
        </div>
        
        <div v-else class="items-grid">
          <div 
            v-for="item in items" 
            :key="item.id"
            class="item-card"
          >
            <h3>{{ item.name || 'Unnamed Item' }}</h3>
            <p>{{ item.description || 'No description' }}</p>
            <div class="item-meta">
              <span class="badge">ID: {{ item.id }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="actions mt-4">
        <button @click="loadData" class="btn btn-primary">
          🔄 Refresh Data
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sample-page {
  max-width: 1000px;
  margin: 0 auto;
}

.sample-page h1 {
  color: var(--secondary-color);
  margin-bottom: 1rem;
}

.sample-page > p {
  color: #666;
  margin-bottom: 2rem;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  text-align: center;
}

.loading-container p {
  margin-top: 1rem;
  color: #666;
}

.card-content pre {
  background-color: #f8f8f8;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  padding: 1rem;
  overflow-x: auto;
  font-size: 0.875rem;
  line-height: 1.5;
}

.empty-state {
  text-align: center;
  padding: 3rem 2rem;
  color: #999;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.item-card {
  background-color: #f9f9f9;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  padding: 1.5rem;
  transition: all 0.3s ease;
}

.item-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}

.item-card h3 {
  font-size: 1.25rem;
  margin-bottom: 0.75rem;
  color: var(--secondary-color);
}

.item-card p {
  color: #666;
  margin-bottom: 1rem;
  line-height: 1.5;
}

.item-meta {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: var(--primary-color);
  color: white;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

@media (max-width: 768px) {
  .items-grid {
    grid-template-columns: 1fr;
  }
}
</style>
