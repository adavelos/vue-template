/**
 * Sample Service
 * Handles API calls to the backend
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

/**
 * Generic fetch wrapper with error handling
 */
async function apiFetch(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`
  
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: response.statusText }))
      throw new Error(error.message || `HTTP ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error)
    throw error
  }
}

/**
 * Get sample data from the API
 */
export async function getSampleData() {
  return apiFetch('/sample')
}

/**
 * Get items list
 */
export async function getItems() {
  return apiFetch('/items')
}

/**
 * Create a new item
 */
export async function createItem(data) {
  return apiFetch('/items', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

/**
 * Update an existing item
 */
export async function updateItem(id, data) {
  return apiFetch(`/items/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

/**
 * Delete an item
 */
export async function deleteItem(id) {
  return apiFetch(`/items/${id}`, {
    method: 'DELETE',
  })
}

export default {
  getSampleData,
  getItems,
  createItem,
  updateItem,
  deleteItem,
}
