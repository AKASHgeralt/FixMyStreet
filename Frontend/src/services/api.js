const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to get auth token from localStorage
const getToken = () => {
  return localStorage.getItem('token');
};

// Helper function to set auth token
const setToken = (token) => {
  localStorage.setItem('token', token);
};

// Helper function to remove auth token
const removeToken = () => {
  localStorage.removeItem('token');
};

// Base fetch function with auth headers
const apiCall = async (endpoint, options = {}) => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    // Try to parse JSON, but handle non-JSON responses
    let data;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(text || `Request failed with status ${response.status}`);
      }
    }

    if (!response.ok) {
      throw new Error(data.message || `Request failed with status ${response.status}`);
    }

    return data;
  } catch (error) {
    // Handle network errors
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      throw new Error('Unable to connect to server. Please make sure the backend is running on http://localhost:5000');
    }
    throw error;
  }
};

// Auth API
export const authAPI = {
  register: async (username, email, password) => {
    const data = await apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password }),
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  login: async (email, password) => {
    const data = await apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  getMe: async () => {
    return await apiCall('/auth/me');
  },

  logout: () => {
    removeToken();
  },
};

// Reports API
export const reportsAPI = {
  createReport: async (reportData) => {
    const formData = new FormData();
    formData.append('title', reportData.title);
    formData.append('description', reportData.description);
    formData.append('location', reportData.location || '');
    
    if (reportData.latitude && reportData.longitude) {
      formData.append('latitude', reportData.latitude);
      formData.append('longitude', reportData.longitude);
    }
    
    if (reportData.priority) {
      formData.append('priority', reportData.priority);
    }
    
    if (reportData.image) {
      formData.append('image', reportData.image);
    }

    const token = getToken();
    const response = await fetch(`${API_BASE_URL}/reports`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });

    let data;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(text || `Request failed with status ${response.status}`);
      }
    }

    if (!response.ok) {
      throw new Error(data.message || 'Failed to create report');
    }
    return data;
  },

  getUserReports: async () => {
    return await apiCall('/reports');
  },

  getReportById: async (id) => {
    return await apiCall(`/reports/${id}`);
  },

  updateReport: async (id, updates) => {
    return await apiCall(`/reports/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  deleteReport: async (id) => {
    return await apiCall(`/reports/${id}`, {
      method: 'DELETE',
    });
  },
};

// Notifications API
export const notificationsAPI = {
  getNotifications: async () => {
    return await apiCall('/notifications');
  },

  markAsRead: async (id) => {
    return await apiCall(`/notifications/${id}/read`, {
      method: 'PUT',
    });
  },

  markAllAsRead: async () => {
    return await apiCall('/notifications/read-all', {
      method: 'PUT',
    });
  },

  deleteNotification: async (id) => {
    return await apiCall(`/notifications/${id}`, {
      method: 'DELETE',
    });
  },
};

// Users/Dashboard API
export const usersAPI = {
  getDashboardStats: async () => {
    return await apiCall('/users/dashboard/stats');
  },
};

// Government Auth API
export const govAuthAPI = {
  login: async (email, password) => {
    const data = await apiCall('/gov/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    // Reuse same token storage so protected calls work
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },
  me: async () => {
    return await apiCall('/gov/auth/me');
  }
};

export { getToken, setToken, removeToken };

