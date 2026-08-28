# 📝 Note Maker 2025

A responsive note-taking web application built with the **MERN stack** and **Redux** for state management. Users can securely sign up, log in, and manage their personal notes with full CRUD functionality and search.

## 🚀 Features

- 🔐 **User Authentication** — Secure signup and login using JWT (JSON Web Tokens)
- 📝 **Create Notes** — Add new notes quickly and easily
- ✏️ **Edit Notes** — Update existing notes anytime
- 🗑️ **Delete Notes** — Remove notes you no longer need
- 👀 **View Notes** — Browse all your saved notes in one place
- 🔍 **Search Notes** — Instantly find notes by keyword
- 📱 **Responsive Design** — Works seamlessly across desktop, tablet, and mobile

## 🛠️ Tech Stack

**Frontend**
- React
- Redux (state management)

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB

**Authentication**
- JSON Web Tokens (JWT)

## 📂 Project Structure

```
note-maker-2025/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── redux/
│   │   ├── pages/
│   │   └── App.js
│   └── package.json
├── server/                 # Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
├── .env.example
├── .gitignore
└── README.md
```

## ⚙️ Getting Started

### Prerequisites
- Node.js installed
- MongoDB (local or Atlas connection string)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/<your-username>/note-maker-2025.git
   cd note-maker-2025
   ```

2. Install backend dependencies
   ```bash
   cd server
   npm install
   ```

3. Install frontend dependencies
   ```bash
   cd ../client
   npm install
   ```

4. Set up environment variables

   Create a `.env` file in the `server` folder:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```

5. Run the backend
   ```bash
   cd server
   npm start
   ```

6. Run the frontend
   ```bash
   cd client
   npm start
   ```

7. Open [http://localhost:3000](http://localhost:3000) in your browser 🎉

## 🔑 API Endpoints (Example)

| Method | Endpoint             | Description           |
|--------|----------------------|------------------------|
| POST   | `/api/auth/signup`   | Register a new user   |
| POST   | `/api/auth/login`    | Log in a user          |
| GET    | `/api/notes`         | Get all notes          |
| POST   | `/api/notes`         | Create a new note       |
| PUT    | `/api/notes/:id`     | Update a note           |
| DELETE | `/api/notes/:id`     | Delete a note           |
| GET    | `/api/notes/search`  | Search notes            |

## 🖼️ Screenshots

_Add screenshots or a demo GIF of your app here to make the repo more engaging._

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](../../issues).

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
