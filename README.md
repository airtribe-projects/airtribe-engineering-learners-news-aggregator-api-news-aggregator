# 📰 News Aggregator API

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Tests](https://img.shields.io/badge/Tests-Passing%20(15%2F15)-success.svg)](#-running-tests)
[![API Docs: Swagger UI](https://img.shields.io/badge/Swagger%20UI-OpenAPI%203.0-green.svg)](http://localhost:3000/api-docs)

A high-performance, feature-rich RESTful News Aggregator API built with **Node.js**, **Express**, and **Zod**. The application allows users to register, set personalized news preferences, fetch aggregated news from **NewsAPI.org**, search news by keyword, mark articles as read/favorite, and access interactive API documentation powered by **Swagger UI**.

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [Environment Configuration](#-environment-configuration)
- [Running the Application](#-running-the-application)
- [Interactive API Documentation (Swagger UI)](#-interactive-api-documentation-swagger-ui)
- [API Reference](#-api-reference)
  - [Authentication](#1-authentication)
  - [User Preferences](#2-user-preferences)
  - [News Aggregation & Search](#3-news-aggregation--search)
  - [Read & Favorite Tracking](#4-read--favorite-tracking)
- [Error Handling & Status Codes](#-error-handling--status-codes)
- [Running Tests](#-running-tests)

---

## 🚀 Overview

The News Aggregator API acts as an intelligent intermediary between end users and external news services. It solves rate limiting, latency, and customization challenges by implementing:
1. **User Authentication & Profiles**: Secure password hashing with `bcrypt` and stateless JWT-based session tokens.
2. **Preference Personalization**: Custom topic preferences (e.g. `technology`, `science`, `business`) dynamically tailoring the news feed.
3. **In-Memory Caching & Background Refresh**: Fast response times with TTL-based caching and automated background periodic cache refresh to keep feeds updated without blocking user requests.
4. **Article Interactions**: Persistent tracking of read articles and user favorites with generated article IDs.
5. **Robust Input Validation**: Strict request payload schema validation using `Zod`.

---

## ✨ Key Features

- 🔐 **Secure User Authentication**: Registration and Login with bcrypt password hashing (10 salt rounds) and JSON Web Tokens (JWT).
- ⚙️ **Personalized Preferences**: Set, retrieve, and update user preferences with instant validation.
- 📡 **External News Aggregation**: Seamless integration with NewsAPI.org (`/everything` and `/top-headlines`).
- ⚡ **In-Memory Caching & Background Refresh**: High-speed retrieval from in-memory cache with configurable TTL and non-blocking background polling.
- 🔍 **Keyword Search**: Filter and search news articles by custom search terms.
- 🔖 **Read & Favorites Tracking**: Mark articles as read or bookmark them as favorites with instant retrieval endpoints.
- 🛡️ **Validation & Error Handling**: Zod schema validation middleware returning clear, actionable validation error messages.
- 📖 **Interactive Swagger UI**: Full OpenAPI 3.0 specification available out of the box at `/api-docs`.

---

## 🛠 Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **Node.js** (>= 18) | Runtime environment |
| **Express.js** | Web framework and routing |
| **Zod** | Schema declaration and payload validation |
| **Bcrypt** | Secure password hashing |
| **JSON Web Token (JWT)** | Token-based stateless authentication |
| **Axios** | HTTP client for external NewsAPI requests |
| **Swagger UI Express** | Interactive OpenAPI 3.0 API documentation |
| **Tap** | Test framework and runner |
| **Supertest** | HTTP assertions for automated testing |
| **Dotenv** | Environment variable management |

---

## 📂 Project Architecture

```text
news-aggregator-api/
├── controllers/            # Request handlers & response logic
│   ├── authController.js       # User signup & login
│   ├── preferenceController.js # Preference get & update
│   └── newsController.js       # News fetch, search, read/favorite
├── docs/                   # OpenAPI 3.0 specification
│   └── swagger.json            # Swagger UI schema definitions
├── middleware/             # Express middlewares
│   ├── authMiddleware.js       # JWT verification & user injection
│   └── validate.js             # Zod validation middleware
├── models/                 # Data layer & in-memory models
│   └── userModel.js            # User store, preferences & article bookmarks
├── routes/                 # Express API routes
│   ├── authRoutes.js           # /users/signup, /users/login
│   ├── preferenceRoutes.js     # /users/preferences
│   └── newsRoutes.js           # /news, /news/search, /news/:id/read, etc.
├── services/               # Core business logic & integrations
│   ├── cacheService.js         # TTL Cache & article memory store
│   └── newsService.js          # NewsAPI.org client & background refresh
├── test/                   # Automated test suite
│   └── server.test.js          # Tap & Supertest integration tests
├── validators/             # Zod schemas
│   └── schemas.js              # Auth and preference validation schemas
├── .env.example            # Environment variables template
├── app.js                  # Express app setup, Swagger mounting & server entry
├── package.json            # Dependencies and scripts
└── README.md               # Project documentation
```

---

## 📋 Prerequisites

- **Node.js**: Version `18.0.0` or higher
- **npm**: Version `8.0.0` or higher
- **NewsAPI Key**: Free API key from [newsapi.org](https://newsapi.org)

---

## 💻 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd news-aggregator-api-PerkyLionDJ
   ```

2. **Install project dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```

---

## ⚙️ Environment Configuration

Edit `.env` to configure your environment:

```ini
# Server Port (default: 3000)
PORT=3000

# External NewsAPI key from https://newsapi.org
NEWS_API_KEY=your_news_api_key_here

# Secret key used for signing JWT tokens
JWT_SECRET=your_jwt_secret_key_here

# In-memory news cache TTL in milliseconds (default: 300000 = 5 minutes)
NEWS_CACHE_TTL_MS=300000

# Periodic background cache refresh interval in milliseconds (default: 300000 = 5 minutes)
NEWS_REFRESH_INTERVAL_MS=300000
```

---

## 🏃 Running the Application

### Start the Server
```bash
npm start
```

Or run directly with Node:
```bash
node app.js
```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

---

## 📖 Interactive API Documentation (Swagger UI)

Interactive API documentation powered by Swagger UI is hosted directly within the application.

- **Swagger UI Interactive Explorer**: [http://localhost:3000/api-docs](http://localhost:3000/api-docs) (or [http://localhost:3000/docs](http://localhost:3000/docs))
- **Raw OpenAPI 3.0 JSON Specification**: [http://localhost:3000/api-docs.json](http://localhost:3000/api-docs.json)

> **Tip**: You can authenticate requests directly in the Swagger UI by clicking the **Authorize 🔓** button and entering your JWT token (`Bearer <your_token>`).

---

## 📡 API Reference

### Summary of Endpoints

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/users/signup` (or `/signup`) | ❌ | Register a new user |
| `POST` | `/users/login` (or `/login`) | ❌ | Login user and obtain JWT token |
| `GET` | `/users/preferences` (or `/preferences`) | ✅ | Retrieve authenticated user's preferences |
| `PUT` | `/users/preferences` (or `/preferences`) | ✅ | Update authenticated user's preferences |
| `GET` | `/news` | ✅ | Get personalized news feed based on preferences |
| `GET` | `/news/search/:keyword` | ✅ | Search news articles by keyword |
| `POST` | `/news/:id/read` | ✅ | Mark a specific article as read |
| `POST` | `/news/:id/favorite` | ✅ | Mark a specific article as favorite |
| `GET` | `/news/read` | ✅ | Get all read articles for current user |
| `GET` | `/news/favorites` | ✅ | Get all favorited articles for current user |
| `GET` | `/api-docs` | ❌ | Interactive Swagger UI API documentation |

---

### 1. Authentication

#### Register User
`POST /users/signup` (also available at `POST /users/register`, `POST /signup`, `POST /register`)

- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "name": "Clark Kent",
    "email": "clark@superman.com",
    "password": "Krypt()n8",
    "preferences": ["technology", "science", "movies"]
  }
  ```
- **Responses**:
  - `200 OK`:
    ```json
    {
      "message": "User registered successfully"
    }
    ```
  - `400 Bad Request` (Validation error or user already exists):
    ```json
    {
      "error": "Validation failed",
      "details": [
        { "field": "email", "message": "Invalid email format" },
        { "field": "password", "message": "Password must be at least 6 characters long" }
      ]
    }
    ```
- **Example cURL**:
  ```bash
  curl -X POST http://localhost:3000/users/signup \
    -H "Content-Type: application/json" \
    -d '{"name":"Clark Kent","email":"clark@superman.com","password":"Krypt()n8","preferences":["technology","movies"]}'
  ```

---

#### Login User
`POST /users/login` (also available at `POST /login`)

- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "email": "clark@superman.com",
    "password": "Krypt()n8"
  }
  ```
- **Responses**:
  - `200 OK`:
    ```json
    {
      "message": "Login successful",
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImNsYXJrQHN1cGVybWFuLmNvbSIsIm5hbWUiOiJDbGFyayBLZW50IiwiaWF0IjoxNzg4NzgwODAwLCJleHAiOjE3ODg3ODQ0MDB9..."
    }
    ```
  - `401 Unauthorized`:
    ```json
    {
      "error": "Invalid email or password"
    }
    ```
- **Example cURL**:
  ```bash
  curl -X POST http://localhost:3000/users/login \
    -H "Content-Type: application/json" \
    -d '{"email":"clark@superman.com","password":"Krypt()n8"}'
  ```

---

### 2. User Preferences

#### Get Preferences
`GET /users/preferences` (also available at `GET /preferences`)

- **Headers**: `Authorization: Bearer <your_jwt_token>`
- **Responses**:
  - `200 OK`:
    ```json
    {
      "preferences": ["technology", "movies"]
    }
    ```
  - `401 Unauthorized`:
    ```json
    {
      "error": "Access token required"
    }
    ```
- **Example cURL**:
  ```bash
  curl -X GET http://localhost:3000/users/preferences \
    -H "Authorization: Bearer <your_jwt_token>"
  ```

---

#### Update Preferences
`PUT /users/preferences` (also available at `PUT /preferences`)

- **Headers**:
  - `Authorization: Bearer <your_jwt_token>`
  - `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "preferences": ["gaming", "artificial intelligence", "space"]
  }
  ```
- **Responses**:
  - `200 OK`:
    ```json
    {
      "message": "Preferences updated successfully",
      "preferences": ["gaming", "artificial intelligence", "space"]
    }
    ```
  - `400 Bad Request`:
    ```json
    {
      "error": "Validation failed",
      "details": [
        { "field": "preferences", "message": "Preferences must be an array of strings" }
      ]
    }
    ```
- **Example cURL**:
  ```bash
  curl -X PUT http://localhost:3000/users/preferences \
    -H "Authorization: Bearer <your_jwt_token>" \
    -H "Content-Type: application/json" \
    -d '{"preferences":["gaming","artificial intelligence","space"]}'
  ```

---

### 3. News Aggregation & Search

#### Get Personalized News Feed
`GET /news`

Fetches news matching the authenticated user's preferences. If cached, articles are served immediately from memory.

- **Headers**: `Authorization: Bearer <your_jwt_token>`
- **Responses**:
  - `200 OK`:
    ```json
    {
      "news": [
        {
          "id": "art_1a2b3c4d5e",
          "source": { "id": "techcrunch", "name": "TechCrunch" },
          "author": "Jane Doe",
          "title": "Exciting AI advancements launched today",
          "description": "A comprehensive look at today's innovations.",
          "url": "https://techcrunch.com/2026/09/06/ai-advancements",
          "urlToImage": "https://techcrunch.com/image.jpg",
          "publishedAt": "2026-09-06T18:00:00Z",
          "content": "Full article preview..."
        }
      ]
    }
    ```
- **Example cURL**:
  ```bash
  curl -X GET http://localhost:3000/news \
    -H "Authorization: Bearer <your_jwt_token>"
  ```

---

#### Search News by Keyword
`GET /news/search/:keyword`

- **Headers**: `Authorization: Bearer <your_jwt_token>`
- **Path Parameter**: `keyword` (e.g. `space`, `quantum`, `cricket`)
- **Responses**:
  - `200 OK`:
    ```json
    {
      "query": "space",
      "count": 10,
      "news": [
        {
          "id": "art_9f8e7d6c5b",
          "source": { "id": "nasa", "name": "NASA" },
          "author": "NASA Newsroom",
          "title": "New deep space telescope findings",
          "description": "Astronomers discover exoplanet atmospheres.",
          "url": "https://nasa.gov/news/deep-space",
          "urlToImage": "https://nasa.gov/images/telescope.jpg",
          "publishedAt": "2026-09-06T14:30:00Z",
          "content": "Article content..."
        }
      ]
    }
    ```
- **Example cURL**:
  ```bash
  curl -X GET http://localhost:3000/news/search/space \
    -H "Authorization: Bearer <your_jwt_token>"
  ```

---

### 4. Read & Favorite Tracking

#### Mark Article as Read
`POST /news/:id/read`

- **Headers**: `Authorization: Bearer <your_jwt_token>`
- **Path Parameter**: `id` - Unique identifier of the article (e.g. `art_1a2b3c4d5e`)
- **Responses**:
  - `200 OK`:
    ```json
    {
      "message": "Article marked as read",
      "articleId": "art_1a2b3c4d5e"
    }
    ```
  - `404 Not Found`:
    ```json
    {
      "error": "Article not found"
    }
    ```
- **Example cURL**:
  ```bash
  curl -X POST http://localhost:3000/news/art_1a2b3c4d5e/read \
    -H "Authorization: Bearer <your_jwt_token>"
  ```

---

#### Mark Article as Favorite
`POST /news/:id/favorite`

- **Headers**: `Authorization: Bearer <your_jwt_token>`
- **Path Parameter**: `id` - Unique identifier of the article
- **Responses**:
  - `200 OK`:
    ```json
    {
      "message": "Article marked as favorite",
      "articleId": "art_1a2b3c4d5e"
    }
    ```
  - `404 Not Found`:
    ```json
    {
      "error": "Article not found"
    }
    ```
- **Example cURL**:
  ```bash
  curl -X POST http://localhost:3000/news/art_1a2b3c4d5e/favorite \
    -H "Authorization: Bearer <your_jwt_token>"
  ```

---

#### Get All Read Articles
`GET /news/read`

- **Headers**: `Authorization: Bearer <your_jwt_token>`
- **Responses**:
  - `200 OK`:
    ```json
    {
      "count": 1,
      "readArticles": [
        {
          "id": "art_1a2b3c4d5e",
          "title": "Exciting AI advancements launched today",
          "url": "https://techcrunch.com/2026/09/06/ai-advancements",
          "readAt": "2026-09-06T19:30:00.000Z"
        }
      ]
    }
    ```
- **Example cURL**:
  ```bash
  curl -X GET http://localhost:3000/news/read \
    -H "Authorization: Bearer <your_jwt_token>"
  ```

---

#### Get All Favorite Articles
`GET /news/favorites`

- **Headers**: `Authorization: Bearer <your_jwt_token>`
- **Responses**:
  - `200 OK`:
    ```json
    {
      "count": 1,
      "favoriteArticles": [
        {
          "id": "art_1a2b3c4d5e",
          "title": "Exciting AI advancements launched today",
          "url": "https://techcrunch.com/2026/09/06/ai-advancements",
          "favoritedAt": "2026-09-06T19:35:00.000Z"
        }
      ]
    }
    ```
- **Example cURL**:
  ```bash
  curl -X GET http://localhost:3000/news/favorites \
    -H "Authorization: Bearer <your_jwt_token>"
  ```

---

## 🛡️ Error Handling & Status Codes

The API employs a centralized error handling strategy with standard HTTP status codes and uniform JSON error payloads:

| Status Code | Description | Typical Scenario |
| :--- | :--- | :--- |
| `200 OK` | Success | Request succeeded and returned data or confirmation. |
| `400 Bad Request` | Client Error | Malformed JSON, missing required fields, or Zod validation errors. |
| `401 Unauthorized` | Auth Error | Missing, malformed, invalid, or expired JWT token. |
| `404 Not Found` | Resource Missing | Endpoint doesn't exist or referenced article ID not found. |
| `500 Internal Server Error` | Server Error | Unhandled server exception. |
| `502 Bad Gateway` | Upstream Error | External NewsAPI responded with an error or invalid status. |
| `503 Service Unavailable` | Network Error | External NewsAPI network unreachable or timed out. |

---

## 🧪 Running Tests

The test suite uses **Tap** and **Supertest** to validate end-to-end integration and endpoint functionality across all modules.

To run the automated tests:
```bash
npm run test
```

### Test Coverage Highlights
- ✅ **Authentication**: User registration, missing email/password handling, duplicate email prevention, login credential verification, and JWT generation.
- ✅ **Preferences**: Retrieve preferences, update preferences, and protected route access control.
- ✅ **News Aggregation & Search**: Authenticated news feed retrieval and keyword search.
- ✅ **Read & Favorite Tracking**: Mark article as read, mark article as favorite, and retrieval of read/favorited lists.
- ✅ **Swagger UI & OpenAPI Spec**: Validation that the OpenAPI 3.0 specification endpoint (`/api-docs.json`) is served properly.
