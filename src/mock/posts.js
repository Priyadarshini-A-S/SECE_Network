export const mockPosts = [
  {
    id: 1,
    userId: 2,
    content: 'Excited to announce our upcoming AI/ML Hackathon! Looking for teammates interested in NLP and computer vision. Let\'s build something amazing together! 🚀',
    domain: 'GenAI',
    lookingForTeammates: true,
    likes: 24,
    likedBy: [1, 3, 5],
    comments: [
      {
        id: 1,
        userId: 1,
        content: 'This sounds amazing! I\'d love to join your team.',
        timestamp: '2024-01-15T10:30:00Z'
      },
      {
        id: 2,
        userId: 5,
        content: 'Count me in! I have experience with TensorFlow.',
        timestamp: '2024-01-15T11:00:00Z'
      }
    ],
    timestamp: '2024-01-15T09:00:00Z'
  },
  {
    id: 2,
    userId: 1,
    content: 'Just deployed my first microservices architecture on AWS! The journey from monolith to microservices taught me so much about scalability and cloud design patterns. Happy to share my learnings!',
    domain: 'Cloud',
    lookingForTeammates: false,
    likes: 18,
    likedBy: [2, 3],
    comments: [
      {
        id: 3,
        userId: 3,
        content: 'Great work! How did you handle service discovery?',
        timestamp: '2024-01-14T15:20:00Z'
      }
    ],
    timestamp: '2024-01-14T14:00:00Z'
  },
  {
    id: 3,
    userId: 3,
    content: 'Organizing a workshop on Ethical Hacking and Penetration Testing next week. Topics include OWASP Top 10, network scanning, and vulnerability assessment. Open to all! 🔐',
    domain: 'Cybersecurity',
    lookingForTeammates: false,
    likes: 32,
    likedBy: [1, 2, 4, 5],
    comments: [],
    timestamp: '2024-01-13T12:00:00Z'
  },
  {
    id: 4,
    userId: 4,
    content: 'Working on a smart home automation project using ESP32 and MQTT. Need teammates with experience in embedded systems and mobile app development. Let\'s connect! 🏠',
    domain: 'ES&IoT',
    lookingForTeammates: true,
    likes: 15,
    likedBy: [1, 5],
    comments: [
      {
        id: 4,
        userId: 5,
        content: 'I can help with the mobile app side!',
        timestamp: '2024-01-12T16:45:00Z'
      }
    ],
    timestamp: '2024-01-12T16:00:00Z'
  },
  {
    id: 5,
    userId: 5,
    content: 'Presenting our research paper on "Real-time Data Analytics using Apache Kafka and Spark" at the upcoming tech conference. Grateful for this opportunity! 📊',
    domain: 'Data Science',
    lookingForTeammates: false,
    likes: 28,
    likedBy: [1, 2, 3, 4],
    comments: [
      {
        id: 5,
        userId: 2,
        content: 'Congratulations! Looking forward to your presentation.',
        timestamp: '2024-01-11T10:15:00Z'
      }
    ],
    timestamp: '2024-01-11T09:00:00Z'
  }
];
