export const mockMessages = {
  1: {
    2: [
      { id: 1, senderId: 2, text: 'Hey! Saw your cloud project. Impressive work!', timestamp: '2024-01-15T10:00:00Z' },
      { id: 2, senderId: 1, text: 'Thanks! Your AI hackathon sounds exciting.', timestamp: '2024-01-15T10:05:00Z' },
      { id: 3, senderId: 2, text: 'Would love to collaborate on a project sometime!', timestamp: '2024-01-15T10:10:00Z' }
    ],
    3: [
      { id: 4, senderId: 1, text: 'Hi, interested in your security workshop!', timestamp: '2024-01-14T09:00:00Z' },
      { id: 5, senderId: 3, text: 'Great! I\'ll send you the details.', timestamp: '2024-01-14T09:15:00Z' }
    ]
  },
  2: {
    1: [
      { id: 1, senderId: 2, text: 'Hey! Saw your cloud project. Impressive work!', timestamp: '2024-01-15T10:00:00Z' },
      { id: 2, senderId: 1, text: 'Thanks! Your AI hackathon sounds exciting.', timestamp: '2024-01-15T10:05:00Z' },
      { id: 3, senderId: 2, text: 'Would love to collaborate on a project sometime!', timestamp: '2024-01-15T10:10:00Z' }
    ]
  },
  3: {
    1: [
      { id: 4, senderId: 1, text: 'Hi, interested in your security workshop!', timestamp: '2024-01-14T09:00:00Z' },
      { id: 5, senderId: 3, text: 'Great! I\'ll send you the details.', timestamp: '2024-01-14T09:15:00Z' }
    ]
  }
};

export const mockConnections = {
  1: [2, 3, 5],
  2: [1, 5],
  3: [1],
  4: [5],
  5: [1, 2, 4]
};
