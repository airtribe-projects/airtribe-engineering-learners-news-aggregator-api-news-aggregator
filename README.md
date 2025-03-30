[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=18904076&assignment_repo_type=AssignmentRepo)
# 📰 Personalized News Aggregator API

## Project Overview
This is a RESTful API for a **Personalized News Aggregator** that fetches news articles based on user preferences. The API supports authentication, caching with Redis, marking news as read/favorite, and search functionality.

## Features
- **User Authentication** (Register, Login, JWT Authentication)
- **Fetch News Based on Preferences** (with caching using Redis)
- **Mark News as Read/Favorite**
- **Search News by Keyword**
- **Periodic Cache Updates** to refresh news
- **Error Handling & Input Validation**

## Installation

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local or cloud)
- Redis (for caching)

### Setup & Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/news-aggregator-api.git
   cd news-aggregator-api
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/newsDB
   JWT_SECRET=your_jwt_secret
   NEWS_API_KEY=your_newsapi_key
   ```
4. Start the Redis server (if not running already):
   ```bash
   redis-server
   ```
5. Run the server:
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
| Method | Endpoint          | Description       |
|--------|------------------|-------------------|
| POST   | `/api/auth/register` | Register new user |
| POST   | `/api/auth/login` | Login & get JWT token |

### News
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/news` | Fetch personalized news (based on user preferences) |
| POST   | `/api/news/:id/read` | Mark an article as read |
| POST   | `/api/news/:id/favorite` | Mark an article as favorite |
| GET    | `/api/news/read` | Get all read articles |
| GET    | `/api/news/favorites` | Get all favorite articles |
| GET    | `/api/news/search/:keyword` | Search for news by keyword |

### Testing
Run unit tests using:
```bash
npm run test
```

---

**Ready to use!** Customize it further to fit your needs. 🚀

