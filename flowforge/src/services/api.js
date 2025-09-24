// src/services/api.js
const API_BASE_URL = 'http://localhost:5000/api';

// Auth API functions
export const authAPI = {
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(credentials)
    });
    return response.json();
  },

  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    });
    return response.json();
  }
};

// Add these to your existing authAPI object
export const userAPI = {
  getCurrentUser: () => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE_URL}/users/me`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    }).then(res => res.json());
  },

  updateProfile: (userData) => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE_URL}/users/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(userData)
    }).then(res => res.json());
  },

  updatePhone: (phone) => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE_URL}/users/phone`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ phone })
    }).then(res => res.json());
  }
};