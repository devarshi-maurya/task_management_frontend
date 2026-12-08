
# Task Management System

A full-stack Task Management Application built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). The application allows users to register, log in, and manage their personal tasks through a simple and user-friendly dashboard.

Users can create, view, edit, delete, search, and filter tasks based on their priority and completion status. Each user's tasks are managed independently, ensuring secure, user-specific access.

---

## 1. Application Screenshots

### 1. User Registration

New users can create an account by providing their name, email address, and password.

<img width="1920" height="1080" alt="Screenshot (2)" src="https://github.com/user-attachments/assets/2bfb63d7-4f5e-470a-97c3-60802a0321d9" />


### 2. User Login

Registered users can securely log in using their email address and password. JWT authentication is used to verify users and provide access to protected routes.

<img width="1920" height="1080" alt="Screenshot (6)" src="https://github.com/user-attachments/assets/0ef47220-ae1a-4ac6-8e38-0767a423c3b8" />

### 3. User Home Page / Dashboard

After successful login, users are redirected to their personal dashboard, where they can view and manage their tasks.

<img width="1920" height="1080" alt="Screenshot (3)" src="https://github.com/user-attachments/assets/e8585fe0-f842-4ebc-ae48-b98bba5e327a" />

### 4. Creating the First Task

Users can create a new task by entering its title, description, priority, and status.

<img width="1920" height="1080" alt="Screenshot (4)" src="https://github.com/user-attachments/assets/18333b91-76bd-465c-a650-4fea8c3a8499" />

### 5. Task Card List

All tasks are displayed in a card-based layout containing task details, priority, and current status. Users can edit or delete individual tasks.

<img width="1920" height="1080" alt="Screenshot (5)" src="https://github.com/user-attachments/assets/48c719b8-7d88-41da-8bad-d8a3ede890a5" />

### 6. Updating Task Status

Users can edit existing tasks and update their status. In this example, Task 2 is updated from "In Progress" to "Completed".

<img width="1920" height="1080" alt="Screenshot (7)" src="https://github.com/user-attachments/assets/bd3f7960-0c23-45be-b8fa-16dca2b5eb9e" />

### 7. Searching for a Task

Users can search for a specific task using its title. In this example, the user searches for "Task 2" to quickly find the required task.

<img width="1920" height="1080" alt="Screenshot (9)" src="https://github.com/user-attachments/assets/2e140573-018c-4e88-a037-758879dcfcf0" />

---

## 2. Features and Functionalities

### A. User Authentication

- User registration with name, email, and password.
- Secure login using email and password.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected routes to prevent unauthorized access.
- User-specific task management.
- User profile information.

### B. Task Management (CRUD)

Users can perform all basic task management operations:

- **Create Task:** Add new tasks with a title, description, priority, and status.
- **View Tasks:** Display all tasks belonging to the logged-in user.
- **Edit Task:** Update task title, description, priority, or status.
- **Delete Task:** Remove unwanted tasks.
- **Update Status:** Change task progress whenever required.

### C. Task Priority Management

Each task supports three priority levels:

- Low
- Medium
- High

Users can filter tasks according to their priority to identify important tasks easily.

### D. Task Status Management

Each task can have one of the following statuses:

- Pending
- In Progress
- Completed

Users can filter tasks based on their current status to track their progress and identify completed or remaining work.

### E. Search Functionality

- Search tasks using their titles.
- Case-insensitive search.
- Dynamically retrieve matching tasks.
- Quickly locate specific tasks without manually browsing the entire task list.

### F. Task Filtering

The application supports filtering based on:

- Task Priority (Low, Medium, High).
- Task Status (Pending, In Progress, Completed).
- Search by Task Title.
- Combined search and filtering.

Users can combine search and filter options to find specific tasks efficiently.

### G. User-Specific Data Access

- Each task is associated with the user who created it.
- Authenticated users can only view their own tasks.
- Users cannot edit or delete tasks belonging to other users.
- JWT middleware verifies authentication before allowing access to protected APIs.

---

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JWT | User authentication |
| bcryptjs | Password hashing |
| Axios | Frontend API communication |
| React Router | Frontend navigation |
| dotenv | Environment variable management |

---

## 4. Project Architecture

The application follows a structured MVC architecture to maintain separation of concerns and improve code maintainability.

### Backend Structure

```text
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── auth.controller.js
│   └── task.controller.js
│
├── middleware/
│   └── auth.middleware.js
│
├── models/
│   ├── user.model.js
│   └── task.model.js
│
├── routes/
│   ├── auth.routes.js
│   └── task.routes.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

### Frontend Structure

```text
frontend/
│
├── src/
│   ├── api/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
└── package.json
```

---

## 5. REST API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Authenticate user |
| GET | /api/auth/profile | Get logged-in user profile |

### Task Management APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a new task |
| GET | /api/tasks | Retrieve all user tasks |
| GET | /api/tasks/:id | Retrieve a specific task |
| PUT | /api/tasks/:id | Update an existing task |
| DELETE | /api/tasks/:id | Delete a task |

### Search and Filter Examples

```text
GET /api/tasks?search=Task 2

GET /api/tasks?status=Completed

GET /api/tasks?status=Pending

GET /api/tasks?priority=High

GET /api/tasks?status=In Progress&priority=High

GET /api/tasks?search=Task 2&status=Completed
```

All task endpoints require valid JWT authentication.

---

## 6. Database Design

The application uses MongoDB with two main collections.

### Users Collection

| Field | Description |
|---|---|
| _id | Unique user ID |
| name | User's full name |
| email | User's email address |
| password | Hashed password |
| createdAt | Account creation timestamp |
| updatedAt | Last update timestamp |

### Tasks Collection

| Field | Description |
|---|---|
| _id | Unique task ID |
| title | Task title |
| description | Task description |
| priority | Low, Medium, or High |
| status | Pending, In Progress, or Completed |
| user | Reference to the User collection |
| createdAt | Task creation timestamp |
| updatedAt | Last update timestamp |

Each task is associated with a user through the MongoDB ObjectId reference, ensuring user-specific task management.

---

## 7. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Community Server
- Git (optional)

### Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd task_management
```

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_management
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

Start the backend:

```bash
npm run dev
```

### Step 3: Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

### Step 4: Access the Application

Open the frontend URL displayed by Vite, usually:

```text
http://localhost:5173
```

Backend API:

```text
http://localhost:5000
```

---

## 8. Security and Best Practices

- Passwords are hashed using bcryptjs before storing them in MongoDB.
- JWT tokens are used for authentication and authorization.
- Protected routes restrict access to authenticated users.
- Task ownership is verified before retrieving, updating, or deleting tasks.
- Environment variables are used to store database credentials and authentication secrets.
- MVC architecture separates database models, business logic, and API routes.

---

## 9. Conclusion

The Task Management System provides a simple and efficient platform for managing personal tasks. It demonstrates the implementation of full-stack development concepts, including REST API development, database integration, authentication, authorization, CRUD operations, searching, and filtering.

The application is designed with a modular architecture that makes it easy to maintain, extend, and add new features in the future.

---