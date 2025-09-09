# ICN Technical Test – Ivan Christian

**Stack**

- Frontend: Next.js (App Router) + Redux Toolkit
- Backend: NestJS + TypeORM (no Prisma) + JWT
- Database: PostgreSQL
- OpenAI: Suggestions endpoint (`/suggestions`)

## Features

- Register & Login (JWT, bcrypt)
- Todo CRUD (create, list, toggle, delete)
- Generate Task Suggestions via OpenAI

## Setup Instructions

1. First, clone the repository from GitHub into your local machine by running  
   `git clone https://github.com/ivanchristian/icn-todo.git`  
   and then change into the project directory using  
   `cd icn-todo`.

2. Next, configure environment variables for both backend and frontend.  
   Inside the `backend` folder, create a file named `.env` and fill it with:
   PORT=4000
   CORS_ORIGIN=http://localhost:3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASS=postgres
   DB_NAME=icn_todo
   JWT_SECRET=supersecret
   JWT_EXPIRES=7d
   OPENAI_API_KEY=sk-xxx
   Inside the `frontend` folder, create a file named `.env.local` and fill it with:
   NEXT_PUBLIC_API_URL=http://localhost:4000

3. After setting up the environment files, install dependencies and run the backend.  
   Move into the `backend` folder by running `cd backend`, then run `npm install` to install packages.  
   Start the backend with `npm run start:dev`.  
   The backend will be running on `http://localhost:4000`.

4. Once the backend is running, install and run the frontend.  
   Move into the `frontend` folder by running `cd ../frontend`, then run `npm install` to install packages.  
   Start the frontend with `npm run dev`.  
   The frontend will be running on `http://localhost:3000`.

---

## 🗄️ Database Setup

- Make sure PostgreSQL is installed and running on your system.
- Create a database manually (name should match the value in `.env`, for example `icn_todo`).
- TypeORM will automatically generate the necessary tables based on the defined entities.

---

## 🚀 Usage

1. Open the frontend in your browser at `http://localhost:3000`.
2. Register a new account.
3. Login with the account you created to access your Todo List.
4. Add, edit, or delete todos.
5. Click on **"Generate Task Suggestion"** to get AI-powered task ideas using OpenAI.
