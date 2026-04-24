# TaskFlow - Task Management SaaS

A full-stack production-ready Task Management SaaS application built with the MERN stack.

## ✨ Features

- **User Authentication**: Secure Signup and Login with JWT and Bcrypt password hashing.
- **Task Management**: Create, Read, Update, and Delete tasks with multi-user support.
- **Protected Routes**: Dashboard and Task APIs are secured using JWT middleware.
- **Premium UI**: Modern dark mode with Glassmorphism and responsive design using Tailwind CSS.
- **Real-time Notifications**: Success and error feedback using `react-hot-toast`.
- **Loading States**: Seamless user experience with skeleton loaders and spinners.

## 🚀 Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Lucide React, Framer Motion, Axios.
- **Backend**: Node.js, Express, MongoDB, Mongoose.
- **Auth**: JWT (JSON Web Tokens), Bcrypt.js.
- **Deployment**: Ready for Render (Backend) and Vercel (Frontend).

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (Local or Atlas)

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd task-manager-saas
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` folder:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=your_super_secret_key
NODE_ENV=development
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### 4. Run the Application
From the **root directory**, run:
```bash
npm install
npm run dev
```
This will start both the frontend and backend concurrently.

## 📡 API Endpoints

### Auth Routes
- `POST /api/auth/register` - Create a new account
- `POST /api/auth/login` - Authenticate user & get token

### Task Routes (Protected)
- `GET /api/tasks` - Get all tasks for the logged-in user
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update task status/content
- `DELETE /api/tasks/:id` - Delete a task

## 📁 Project Structure

```
task-manager-saas/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # API request handlers
│   ├── middleware/      # Auth & Error middlewares
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routers
│   └── server.js        # Main entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── context/     # Auth state management
│   │   ├── pages/       # Login, Register, Dashboard
│   │   └── services/    # Axios API service
│   └── tailwind.config.js
└── package.json         # Root scripts for concurrency
```

## 🔒 Environment Variables

| Variable | Description | Default |
| :--- | :--- | :--- |
| `MONGO_URI` | MongoDB Connection String | `mongodb://localhost:27017/task-manager` |
| `JWT_SECRET` | Secret key for JWT signing | `supersecretkey123` |
| `PORT` | Backend server port | `5000` |

---

## 📄 License
MIT
