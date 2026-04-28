/**
 * API Service Layer
 * Handles all communication with the Flask backend.
 */

const API_BASE = "http://localhost:5000";

/**
 * Analyze policy text using the AI models.
 * @param {string} text - Policy text to analyze
 * @returns {Promise<Object>} Analysis results
 */
export async function analyzePolicy(text) {
  const response = await fetch(`${API_BASE}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Server error (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch analysis history and dashboard stats.
 * @param {number} limit - Max number of history records
 * @returns {Promise<Object>} { history: [...], stats: {...} }
 */
export async function fetchHistory(limit = 50) {
  const response = await fetch(`${API_BASE}/history?limit=${limit}`);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Server error (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch model information.
 * @returns {Promise<Object>} Model metadata
 */
export async function fetchModelInfo() {
  const response = await fetch(`${API_BASE}/model-info`);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Server error (${response.status})`);
  }

  return response.json();
}
