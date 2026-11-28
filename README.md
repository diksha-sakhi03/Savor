# 🍽️ Savor – Food Ordering Platform

Savor is a full-stack food ordering web application inspired by Zomato, designed to provide users with an interactive platform to explore food and restaurants through a user-friendly interface.

## 🚀 Tech Stack

**Frontend**
- React.js
- Axios
- React Router
- CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB

## ✨ Features

- User Registration and Login
- User Authentication
- Interactive and responsive frontend
- RESTful API development and integration
- MongoDB database connectivity
- Frontend-backend communication using Axios
- Modular backend architecture with separate controllers, routes, middleware, models, and services

## 📁 Project Structure

```text
full_stack_proj/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   │
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── styles/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd full_stack_proj
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

Open a new terminal:

```bash
cd frontend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend directory.

```env

MONGO_URI=your_mongodb_connection_string
```


### 5. Run the Application

**Start the Backend:**

```bash
cd backend
npx nodemon server.js
```

**Start the Frontend:**

```bash
cd frontend
npm run dev
```

The frontend and backend run independently on their respective development servers.

## 🔮 Future Enhancements

- Restaurant discovery and filtering
- Food reels for interactive food discovery
- Food ordering and checkout functionality
- Online payment integration
- Real-time order tracking

## 👩‍💻 Author

**Diksha Sakhi**

GitHub: [@diksha-sakhi03](https://github.com/diksha-sakhi03)

---

⭐ If you find this project interesting, feel free to explore the repository!