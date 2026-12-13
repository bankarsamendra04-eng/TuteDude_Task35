# Workout Buddy

A full-stack **MERN** (MongoDB, Express, React, Node.js) CRUD application with **React Context API** and **`useReducer`** for tracking workouts.

## Purpose & Main Features

Workout Buddy helps users log and manage their gym workouts in one place:

- **View Workouts:** Automatically fetches all saved workouts from MongoDB Atlas, displaying the newest entries first.
- **Add a Workout:** Create a new workout with a **Title**, **Load (in kg)**, and **Reps**, with instant UI updates and input validation.
- **Delete a Workout:** Remove any workout from both the UI and MongoDB Atlas using its delete button.
- **Responsive UI:** Clean two-column layout on desktop that stacks naturally on tablets and mobile devices.
- **Error & Loading Handling:** Shows clear loading states and user-friendly error messages for invalid inputs, missing records, or server connection issues.

## Technologies Used

- **Frontend:** React 19, Vite, React Context API + `useReducer`, Fetch API, CSS3
- **Backend:** Node.js, Express 5, Mongoose, `dotenv`, `cors`, `nodemon` (dev)
- **Database:** MongoDB Atlas (cloud-hosted MongoDB, database name: `workout_buddy`)

## Project Folder Structure

```text
Task 35/
├── backend/
│   ├── controllers/
│   │   └── workoutController.js
│   ├── models/
│   │   └── workoutModel.js
│   ├── routes/
│   │   └── workouts.js
│   ├── .env                 # Your local secrets (excluded from Git)
│   ├── .env.example         # Placeholder environment variables
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── WorkoutDetails.jsx
│   │   │   └── WorkoutForm.jsx
│   │   ├── context/
│   │   │   ├── WorkoutContext.jsx
│   │   │   └── workoutContextValue.js
│   │   ├── hooks/
│   │   │   └── useWorkoutsContext.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example         # Placeholder frontend API URL
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended) and `npm`
- [Git](https://git-scm.com/)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account and cluster (no local MongoDB server installation needed)

## Environment Variables & MongoDB Atlas Setup

### Backend (`backend/.env`)

Create `backend/.env` based on `backend/.env.example`:

```env
PORT=4000
MONGO_URI=your_mongodb_atlas_connection_string_here
```

- In MongoDB Atlas, make sure your cluster is running, a database user is created, and your IP address is allowed under **Network Access**.
- Copy your `mongodb+srv://...` connection string into `MONGO_URI` in `backend/.env`.
- The backend automatically connects to the `workout_buddy` database.
- Never commit `backend/.env` or share your database password.

### Frontend (`frontend/.env` — Optional)

By default, the frontend connects to `http://localhost:4000`. If your backend runs on a different URL or port, create `frontend/.env` based on `frontend/.env.example`:

```env
VITE_API_URL=http://localhost:4000
```

## How to Run Locally

Open two separate terminals in the project root (`Task 35/`):

### 1. Start the Backend Server

```bash
cd backend
npm install
npm run dev
```

The Express API server will start on `http://localhost:4000` after connecting to MongoDB Atlas. (Use `npm start` for production mode.)

### 2. Start the Frontend App

```bash
cd frontend
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`) in your browser.

### Additional Frontend Commands

- `npm run lint` — Run `oxlint` code checks
- `npm run build` — Build the production bundle into `frontend/dist/`

## API Endpoints

Base URL: `http://localhost:4000/api/workouts`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/workouts` | Fetch all workouts (newest first) |
| `POST` | `/api/workouts` | Create a new workout (`title`, `load`, `reps`) |
| `DELETE` | `/api/workouts/:id` | Delete a workout by its MongoDB ObjectId |

### Example `POST /api/workouts` Request Body

```json
{
  "title": "Bench Press",
  "load": 50,
  "reps": 10
}
```
