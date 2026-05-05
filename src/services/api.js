import axios from 'axios';

const BASE = 'http://localhost:5000/api';

// Attach JWT token to every request
const http = axios.create({ baseURL: BASE });

http.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const api = {
  auth: {
    login: async (credentials) => {
      const res = await http.post('/auth/login', credentials);
      localStorage.setItem('token', res.data.token);
      return { data: res.data };
    },
    register: async (userData) => {
      const res = await http.post('/auth/register', userData);
      localStorage.setItem('token', res.data.token);
      return { data: res.data };
    }
  },

  users: {
    getAll: async () => {
      const res = await http.get('/users');
      return { data: res.data };
    },
    getById: async (id) => {
      const res = await http.get(`/users/${id}`);
      return { data: res.data };
    },
    update: async (id, updates) => {
      const res = await http.put(`/users/${id}`, updates);
      return { data: res.data };
    }
  },

  posts: {
    getAll: async () => {
      const res = await http.get('/posts');
      return { data: res.data };
    },
    create: async (postData) => {
      const res = await http.post('/posts', postData);
      return { data: res.data };
    },
    like: async (postId) => {
      const res = await http.post(`/posts/${postId}/like`);
      return { data: res.data };
    },
    comment: async (postId, commentData) => {
      const res = await http.post(`/posts/${postId}/comment`, commentData);
      return { data: res.data };
    }
  },

  connections: {
    request: async (fromUserId, toUserId) => {
      const res = await http.post('/connections/request', { toUserId });
      return { data: res.data };
    },
    getConnections: async (userId) => {
      const res = await http.get(`/connections/${userId}`);
      return { data: res.data };
    }
  },

  messages: {
    getConversation: async (userId, otherUserId) => {
      const res = await http.get(`/messages/${userId}/${otherUserId}`);
      return { data: res.data };
    },
    send: async (fromUserId, toUserId, text) => {
      const res = await http.post('/messages', { toUserId, text });
      return { data: res.data };
    }
  },

  teammate: {
    sendInterest: async (postId) => {
      const res = await http.post('/teammate/request', { postId });
      return { data: res.data };
    },
    getRequestsForPost: async (postId) => {
      const res = await http.get(`/teammate/requests/${postId}`);
      return { data: res.data };
    },
    getMyRequests: async () => {
      const res = await http.get('/teammate/my-requests');
      return { data: res.data };
    },
    accept: async (requestId) => {
      const res = await http.patch(`/teammate/request/${requestId}/accept`);
      return { data: res.data };
    },
    reject: async (requestId) => {
      const res = await http.patch(`/teammate/request/${requestId}/reject`);
      return { data: res.data };
    }
  },

  groups: {
    getMyGroups: async () => {
      const res = await http.get('/groups/my');
      return { data: res.data };
    },
    getById: async (id) => {
      const res = await http.get(`/groups/${id}`);
      return { data: res.data };
    },
    getMessages: async (groupId) => {
      const res = await http.get(`/groups/${groupId}/messages`);
      return { data: res.data };
    },
    sendMessage: async (groupId, text) => {
      const res = await http.post(`/groups/${groupId}/messages`, { text });
      return { data: res.data };
    }
  }
};

export default api;
