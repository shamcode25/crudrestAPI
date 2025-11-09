# Node.js RESTful API with Express, PostgreSQL, and React

A full-stack CRUD application with a Node.js/Express backend and React frontend, connected to a PostgreSQL database.

## 🚀 Features

- **Backend**: RESTful API with Express.js
- **Database**: PostgreSQL
- **Frontend**: React.js
- **CRUD Operations**: Create, Read, Update, Delete users

## 📁 Project Structure

```
.
├── node-api-postgres/          # Backend (Express + PostgreSQL)
│   ├── index.js               # Express server
│   ├── queries.js             # Database queries
│   └── package.json
│
└── node-api-postgres-frontend/ # Frontend (React)
    ├── src/
    │   └── App.js             # Main React component
    └── package.json
```

## 🛠️ Setup

### Prerequisites

- Node.js and npm installed
- PostgreSQL installed and running
- Database and user created (see below)

### Database Setup

1. Create a PostgreSQL database:
```sql
CREATE DATABASE api;
```

2. Create a user:
```sql
CREATE ROLE me WITH LOGIN PASSWORD 'password';
ALTER ROLE me CREATEDB;
```

3. Create the users table:
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(30),
  email VARCHAR(30)
);
```

### Backend Setup

1. Navigate to the backend directory:
```bash
cd node-api-postgres
```

2. Install dependencies:
```bash
npm install
```

3. Update database credentials in `queries.js` if needed.

4. Start the server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd node-api-postgres-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` (or 3001 if 3000 is taken)

## 📡 API Endpoints

- `GET /` - API info
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create a new user
- `PUT /users/:id` - Update a user
- `DELETE /users/:id` - Delete a user

## 🧪 Testing the API

You can test the API endpoints using:
- Browser (for GET requests)
- Postman
- curl
- Thunder Client (VS Code extension)

Example:
```bash
# Get all users
curl http://localhost:5000/users

# Create a user
curl -X POST http://localhost:5000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com"}'
```

## 📝 License

MIT

## 👤 Author

Your Name

