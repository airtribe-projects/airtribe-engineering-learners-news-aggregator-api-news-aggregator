# 📰 News Aggregator API

A secure, user-personalized news aggregator built with **Node.js**,**Express.js**, **MongoDB**, **JWT authentication**, and integrated with external news APIs like **NewsAPI**. Users can register, log in, save and fetch their preferences, fetch news, mark articles as read or favorite, and search for news articles.

---

## 📁 Table of Contents

- [📦 Project Setup](#-project-setup)
- [👤 User Authentication](#-user-authentication)
- [⚙️ User Preferences](#️-user-preferences)
- [🌐 News Fetching](#-news-fetching)
- [🧪 Input Validation & Error Handling](#-input-validation--error-handling)
- [⭐ Optional Features](#-optional-features)
- [📬 API Endpoints Summary](#-api-endpoints-summary)
- [🛠 Technologies Used](#-technologies-used)
- [🚀 Running the Project](#-running-the-project)

---

## 📦 Project Setup

1. **Go the Project Repository folder**
   ```bash
   cd <folder path>/news-aggregator-api
   ```

2. **Install Dependencies**
   ```bash
   npm install express mongoose bcrypt jsonwebtoken dotenv axios
   npm install --save-dev nodemon
   ```

3. **Project Structure**
   ```bash   
   ├── config
   │   └── db.js
   ├── controllers/
   │   └── authController.js
   │   └── newsController.js
   │   └── preferencesController.js
   ├── middleware/
   │   └── authMiddleware.js
   ├── models/
   │   └── articleModel.js
   │   └── usersModel.js
   ├── routes/
   │   └── authRoute.js
   │   └── newsRoute.js
   │   └── preferenceRoute.js
   ├── utils/
   │   └── validateInput.js
   ├── .env
   ├── app.js
   ├── package.json
   └── README.md
   ```

4. Set up your `.env` file:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/news-db
JWT_SECRET=your_jwt_secret
NEWS_API_KEY=your_newsapi_key
```

5. Start the server:

```bash
npm run dev
```

---

## 🚀 Getting Started

### ✅ Prerequisites

- MongoDB running locally or via cloud (e.g., MongoDB Atlas)
- News API key from [https://newsapi.org](https://newsapi.org)

---

## 👤 User Registration & Authentication

### ✅ Register

  **Register a new user**

- **Endpoint:** `POST /api/auth/register`
- **Payload:**
  ```json
  {
    "name": "john",
    "email": "john@example.com",
    "password": "secure123"
  }
  ```

  **Response:**

  ```json
  {
    "message": "Registered successfully",
    "userId": "687dc.................."
  }

- **Details:** Passwords are hashed using `bcrypt`.

### ✅ Login

  **Login an existing user and receive a JWT token**

- **Endpoint:** `POST /api/auth/login`
- **Payload:**
  ```json
  {
    "email": "john@example.com",
    "password": "secure123"
  }
  ```

  **Response:**

  ```json
  {
    "token": "eyJhbGciOiJIUzI1...",
    "name": "john"
  }
  ```

- **Returns:** JWT token to be used in all protected endpoints

---

---

## 🛡️ Authentication Middleware

All routes below require a Bearer Token in the `Authorization` header:

```http
Authorization: <your_token>
```

---

## ⚙️ User Preferences

### ✅ Get Preferences

- **Endpoint:** `GET /api/preferences`
- **Headers:** `Authorization: <token>`

  **Response:**

  ```json
  {
      "category": "technology",
      "language": "en"
  }
  ```

### ✅ Update Preferences

- **Endpoint:** `PUT /api/preferences`
- **Headers:** `Authorization: <token>`
- **Payload:**
  ```json
  {
    "category": "technology",
    "language": "en"
  }
  ```

  **Response:**

  ```json
  {
    "message":"Preferences updated"
  }
  ```

---

## 🌐 News Fetching

### ✅ Fetch Top Headlines

- **Endpoint:** `GET /api/news`
- **Headers:** `Authorization: Bearer <token>`
- Fetches news from external News API (`https://newsapi.org/`) based on user preferences(category + language).
- Saves article metadata to MongoDB with a unique `_id`.

---

## 🧪 Input Validation & Error Handling

- Validates email format and password rules during registration.
- Handles:
  - Missing fields
  - Unauthorized access
  - Invalid tokens
  - API failures

---

## ⭐ Optional Features

### ✅ Mark as Read / Favorite

| Action         | Method | Endpoint                     |
|----------------|--------|------------------------------|
| Mark as Read   | POST   | `/api/news/:id/read`         |
| Mark Favorite  | POST   | `/api/news/:id/favorite`     |
| Get Read       | GET    | `/api/news/read`             |
| Get Favorites  | GET    | `/api/news/favorites`        |

- Only article `_id` is passed in the URL.
- No full JSON body is needed.

### ✅ Search News

- **Endpoint:** `GET /api/news/search/:keyword`
- Searches article titles for matching keywords in MongoDB.

### ✅ Caching

- Implemented using in-memory cache or a Redis alternative.
- Reduces number of external API calls.
- Auto-refresh cache periodically in background.

---

## 📬 API Endpoints Summary

| Method | Endpoint                     | Description                     |
|--------|------------------------------|---------------------------------|
| POST   | `/api/register`              | Register a new user             |
| POST   | `/api/login`                 | Login and receive JWT           |
| GET    | `/api/preferences`           | Get current user preferences    |
| PUT    | `/api/preferences`           | Update user preferences         |
| GET    | `/api/news`                  | Fetch top news by preferences   |
| POST   | `/api/news/:id/read`         | Mark article as read            |
| POST   | `/api/news/:id/favorite`     | Mark article as favorite        |
| GET    | `/api/news/read`             | Get all read articles           |
| GET    | `/api/news/favorites`        | Get all favorite articles       |
| GET    | `/api/news/search/:keyword`  | Search articles by keyword      |

---

## 🛠 Technologies Used

- **Node.js** & **Express.js** – REST API backend
- **MongoDB + Mongoose** – Database layer
- **JWT** – Authentication
- **bcrypt** – Password hashing
- **Axios** – External API communication
- **dotenv** – Environment variable management
- **Postman** – API Testing

---

## 🚀 Running the Project

### 1. Create a `.env` File

```
PORT=3000
MONGO_URI=mongodb://localhost:27017/news-app
JWT_SECRET=your_jwt_secret
NEWS_API_KEY=your_newsapi_key
```

### 2. Start the Server

```bash
npm run dev # or node app.js
```

### 3. Test with Postman

- Register a user → Login → Copy token
- Use token in `Authorization: Bearer <token>` for all other routes