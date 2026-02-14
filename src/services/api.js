import axios from 'axios';
import { mockUsers } from '../mock/users';
import { mockPosts } from '../mock/posts';
import { mockMessages, mockConnections } from '../mock/messages';

const API_BASE_URL = 'http://localhost:5000/api';

// Simulate API delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// In-memory storage (simulating backend state)
let users = [...mockUsers];
let posts = [...mockPosts];
let messages = JSON.parse(JSON.stringify(mockMessages));
let connections = JSON.parse(JSON.stringify(mockConnections));

const api = {
  // Auth endpoints
  auth: {
    login: async (credentials) => {
      await delay();
      const user = users.find(u => 
        (u.email === credentials.email || u.username === credentials.email) && 
        u.password === credentials.password
      );
      if (user) {
        const { password, ...userWithoutPassword } = user;
        return { data: { user: userWithoutPassword, token: 'mock-jwt-token' } };
      }
      throw new Error('Invalid credentials');
    },
    
    register: async (userData) => {
      await delay();
      const exists = users.find(u => u.email === userData.email || u.username === userData.username);
      if (exists) {
        throw new Error('User already exists');
      }
      const newUser = {
        id: users.length + 1,
        ...userData,
        avatar: `https://ui-avatars.com/api/?name=${userData.name}&background=random&color=fff`
      };
      users.push(newUser);
      connections[newUser.id] = [];
      const { password, ...userWithoutPassword } = newUser;
      return { data: { user: userWithoutPassword, token: 'mock-jwt-token' } };
    }
  },

  // User endpoints
  users: {
    getAll: async () => {
      await delay();
      return { data: users.map(({ password, ...user }) => user) };
    },
    
    getById: async (id) => {
      await delay();
      const user = users.find(u => u.id === parseInt(id));
      if (user) {
        const { password, ...userWithoutPassword } = user;
        return { data: userWithoutPassword };
      }
      throw new Error('User not found');
    },
    
    update: async (id, updates) => {
      await delay();
      const index = users.findIndex(u => u.id === parseInt(id));
      if (index !== -1) {
        users[index] = { ...users[index], ...updates };
        const { password, ...userWithoutPassword } = users[index];
        return { data: userWithoutPassword };
      }
      throw new Error('User not found');
    }
  },

  // Post endpoints
  posts: {
    getAll: async () => {
      await delay();
      return { data: posts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)) };
    },
    
    create: async (postData) => {
      await delay();
      const newPost = {
        id: posts.length + 1,
        ...postData,
        likes: 0,
        likedBy: [],
        comments: [],
        timestamp: new Date().toISOString()
      };
      posts.unshift(newPost);
      return { data: newPost };
    },
    
    like: async (postId, userId) => {
      await delay();
      const post = posts.find(p => p.id === parseInt(postId));
      if (post) {
        if (post.likedBy.includes(userId)) {
          post.likedBy = post.likedBy.filter(id => id !== userId);
          post.likes--;
        } else {
          post.likedBy.push(userId);
          post.likes++;
        }
        return { data: post };
      }
      throw new Error('Post not found');
    },
    
    comment: async (postId, commentData) => {
      await delay();
      const post = posts.find(p => p.id === parseInt(postId));
      if (post) {
        const newComment = {
          id: post.comments.length + 1,
          ...commentData,
          timestamp: new Date().toISOString()
        };
        post.comments.push(newComment);
        return { data: post };
      }
      throw new Error('Post not found');
    }
  },

  // Connection endpoints
  connections: {
    request: async (fromUserId, toUserId) => {
      await delay();
      if (!connections[fromUserId]) connections[fromUserId] = [];
      if (!connections[toUserId]) connections[toUserId] = [];
      
      if (!connections[fromUserId].includes(toUserId)) {
        connections[fromUserId].push(toUserId);
        connections[toUserId].push(fromUserId);
      }
      return { data: { success: true } };
    },
    
    getConnections: async (userId) => {
      await delay();
      const userConnections = connections[userId] || [];
      const connectedUsers = users
        .filter(u => userConnections.includes(u.id))
        .map(({ password, ...user }) => user);
      return { data: connectedUsers };
    }
  },

  // Message endpoints
  messages: {
    getConversation: async (userId, otherUserId) => {
      await delay();
      if (messages[userId] && messages[userId][otherUserId]) {
        return { data: messages[userId][otherUserId] };
      }
      return { data: [] };
    },
    
    send: async (fromUserId, toUserId, text) => {
      await delay();
      if (!messages[fromUserId]) messages[fromUserId] = {};
      if (!messages[fromUserId][toUserId]) messages[fromUserId][toUserId] = [];
      if (!messages[toUserId]) messages[toUserId] = {};
      if (!messages[toUserId][fromUserId]) messages[toUserId][fromUserId] = [];
      
      const newMessage = {
        id: messages[fromUserId][toUserId].length + 1,
        senderId: fromUserId,
        text,
        timestamp: new Date().toISOString()
      };
      
      messages[fromUserId][toUserId].push(newMessage);
      messages[toUserId][fromUserId].push(newMessage);
      
      return { data: newMessage };
    }
  }
};

export default api;

// API endpoint documentation
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: 'POST /api/auth/login',
    REGISTER: 'POST /api/auth/register'
  },
  USERS: {
    GET_ALL: 'GET /api/users',
    GET_BY_ID: 'GET /api/users/:id',
    UPDATE: 'PUT /api/users/:id'
  },
  POSTS: {
    GET_ALL: 'GET /api/posts',
    CREATE: 'POST /api/posts',
    LIKE: 'POST /api/posts/:id/like',
    COMMENT: 'POST /api/posts/:id/comment'
  },
  CONNECTIONS: {
    REQUEST: 'POST /api/connections/request',
    GET_CONNECTIONS: 'GET /api/connections/:userId'
  },
  MESSAGES: {
    GET_CONVERSATION: 'GET /api/messages/:userId/:otherUserId',
    SEND: 'POST /api/messages'
  }
};
