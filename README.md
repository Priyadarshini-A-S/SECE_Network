# College Network - Professional Networking Platform

A modern, frontend-only college professional networking platform built with React, Tailwind CSS, and mock data. Students can connect based on domain interests, create posts about events, find teammates, and message each other.

## 🚀 Features

- **Authentication**: Login/Signup with mock credentials
- **Domain-Based Matching**: Find peers based on shared interests (Fullstack, GenAI, ES&IoT, VLSI, Data Science, Cybersecurity, Cloud, etc.)
- **Social Feed**: Create posts, like, comment, and look for teammates
- **Connection System**: Send connection requests and build your network
- **Messaging**: Real-time-style messaging UI (frontend only)
- **Profile Management**: Edit profile, domains, and skills
- **Responsive Design**: Beautiful UI that works on all devices

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - API structure (mocked)
- **Context API** - State management

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── PostCard.jsx
│   ├── CreatePost.jsx
│   └── ProtectedRoute.jsx
├── pages/              # Page components
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── Dashboard.jsx
│   ├── FindPeers.jsx
│   ├── Messages.jsx
│   └── Profile.jsx
├── context/            # React Context
│   └── AuthContext.jsx
├── mock/               # Mock data
│   ├── users.js
│   ├── posts.js
│   └── messages.js
├── services/           # API layer
│   └── api.js
├── App.jsx
├── main.jsx
└── index.css
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open browser**
   Navigate to `http://localhost:5173`

### Demo Credentials

Use these credentials to login:

- **Email**: priyadarshini.as2024cse@sece.ac.in
- **Password**: password123

Or create a new account through the signup page.

## 📋 Available Domains

- Fullstack Development
- Generative AI (GenAI)
- Embedded Systems & IoT (ES&IoT)
- VLSI Design
- Data Science
- Cybersecurity
- Cloud Computing
- Mobile Development
- DevOps
- Blockchain

## 🎨 UI/UX Features

- Modern gradient color scheme (blue/purple)
- Smooth hover effects and transitions
- Rounded cards and components
- Clean typography
- Responsive grid layouts
- Professional LinkedIn-style design

## 🔌 API Structure (Mocked)

The application defines the following API endpoints (simulated with mock data):

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user profile

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post
- `POST /api/posts/:id/like` - Like/unlike post
- `POST /api/posts/:id/comment` - Add comment

### Connections
- `POST /api/connections/request` - Send connection request
- `GET /api/connections/:userId` - Get user connections

### Messages
- `GET /api/messages/:userId/:otherUserId` - Get conversation
- `POST /api/messages` - Send message

All API calls are simulated with a 500ms delay to mimic real network requests.

## 🔄 State Management

- **AuthContext**: Manages user authentication state
- **localStorage**: Persists user session
- **Component State**: Manages local UI state

## 📱 Pages Overview

1. **Login Page** - Email/password authentication
2. **Signup Page** - Account creation with domain selection
3. **Dashboard** - Home feed with posts and create post functionality
4. **Find Peers** - Discover and connect with students by domain
5. **Messages** - Chat interface with connections
6. **Profile** - View and edit user profile

## 🎯 Future Enhancements (Backend Integration)

When ready to add backend:

1. Replace mock API calls in `src/services/api.js` with real Axios calls
2. Set up MongoDB database
3. Create Express.js REST API
4. Implement JWT authentication
5. Add Socket.io for real-time messaging
6. Deploy to cloud platform

## 📝 Notes

- This is a **frontend-only** implementation
- All data is stored in memory and resets on page refresh (except user session in localStorage)
- No real backend or database is required to run this application
- Perfect for prototyping and demonstrating UI/UX concepts

## 🤝 Contributing

This is a college project. Feel free to fork and customize for your needs.

## 📄 License

MIT License - feel free to use this project for learning purposes.

---

Built with ❤️ for college students to connect and collaborate
