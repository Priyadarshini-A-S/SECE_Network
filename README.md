#  College Community & Teammate Finder

A full-stack web application designed to help students **connect, collaborate, and build project teams** efficiently.
This platform enables users to create posts, send teammate requests, form groups, and communicate via messaging.

---

##  Features

*  **User Management**

  * Register and manage user profiles
  * Domain-based interests (AI, Web, Cloud, Data, etc.)

*  **Post Creation**

  * Create project posts
  * Describe requirements and skills needed

*  **Teammate Requests**

  * Send/receive requests for collaboration
  * Accept or reject requests

*  **Group Formation**

  * Automatically form teams upon request acceptance
  * Manage group members

*  **Messaging System**

  * Private chat between users
  * Group chat within teams

---

##  Database Schema

The system uses PostgreSQL with the following core tables:

* `users` – Stores user details
* `posts` – Project posts created by users
* `teammate_requests` – Collaboration requests
* `groups` – Formed teams
* `group_members` – Mapping users to groups
* `messages` – Chat system (private + group)

---

##  Tech Stack

* **Frontend:** React
* **Backend:** Spring Boot
* **Database:** PostgreSQL
* **Tools:** pgAdmin, Git, GitHub

---

##  Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2. Configure Database

* Install PostgreSQL
* Create database:

```sql
CREATE DATABASE college_network;
```

### 3. Update Environment Variables

Example:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=college_network
DB_USER=postgres
DB_PASSWORD=root
```

### 4. Run the application

```bash
# backend
npm start
# or
mvn spring-boot:run
```

---

## 📊 Sample Workflow

1. User creates a post
2. Other users send teammate requests
3. Post owner accepts/rejects requests
4. Accepted users are added to a group
5. Group members collaborate via chat

---

## 🌍 SDG Goals Mapped

This project aligns with the following Sustainable Development Goals:

* **SDG 4** – Quality Education
* **SDG 8** – Decent Work and Economic Growth
* **SDG 9** – Industry, Innovation and Infrastructure
* **SDG 10** – Reduced Inequalities
* **SDG 17** – Partnerships for the Goals

---

##  Future Enhancements

* Real-time chat using WebSockets
* Notification system
* AI-based teammate recommendations
* Profile skill matching

---

##  Author

**Priyadarshini A S**
CSE Student

---


## 📜 License

This project is for educational purposes.
