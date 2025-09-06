// A base URL for all your API endpoints
const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to get the authentication token
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Helper function for making authenticated requests
const authFetch = async (url, options = {}) => {
  const token = getAuthToken();
  const headers = {
    ...options.headers,
  };

  if (token) {
    headers['x-auth-token'] = token;
  }
  
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  } else if (!options.body) {
    delete headers['Content-Type'];
  }
  
  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.msg || 'Something went wrong');
  }

  return response.json();
};

// Projects API calls (now live)
export const projectsAPI = {
  // Get all projects with optional filters
  getAll: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return authFetch(`${API_BASE_URL}/projects?${query}`);
  },

  // Create a new project
  create: async (projectData) => {
    return authFetch(`${API_BASE_URL}/projects`, {
      method: 'POST',
      body: JSON.stringify(projectData),
    });
  },

  // Get project by ID
  getById: async (id) => {
    return authFetch(`${API_BASE_URL}/projects/${id}`);
  },

  // Update project
  update: async (id, projectData) => {
    return authFetch(`${API_BASE_URL}/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(projectData),
    });
  },

  // Delete project
  delete: async (id) => {
    return authFetch(`${API_BASE_URL}/projects/${id}`, {
      method: 'DELETE',
    });
  },

  // Like a project
  like: async (id) => {
    return authFetch(`${API_BASE_URL}/projects/like/${id}`, {
      method: 'PUT',
    });
  },
};

// Upload API calls
export const uploadAPI = {
  // Upload a single file
  single: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return authFetch(`${API_BASE_URL}/upload/single`, {
      method: 'POST',
      body: formData,
    });
  }
};