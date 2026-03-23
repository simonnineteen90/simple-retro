const API_BASE = 'http://localhost:3000/api';

class APIError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new APIError(data.error || 'API request failed', response.status);
    }

    return data;
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new APIError('Network error', 0);
  }
}

export async function fetchCards() {
  return apiRequest('/cards');
}

export async function createCard(cardData) {
  return apiRequest('/cards', {
    method: 'POST',
    body: JSON.stringify(cardData),
  });
}

export async function updateCard(id, updates) {
  return apiRequest(`/cards/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function voteCard(id, increment = true) {
  const method = increment ? 'POST' : 'DELETE';
  return apiRequest(`/cards/${id}/vote`, { method });
}

export async function deleteCard(id) {
  return apiRequest(`/cards/${id}`, { method: 'DELETE' });
}