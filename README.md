<<<<<<< HEAD
# News Aggregator API

A RESTful API for a personalized news aggregator, built with Node.js, Express, MongoDB (Mongoose), bcrypt, JWT, and the NewsAPI.ai (Event Registry) external news provider.

## Features

- **Auth**: register / login with bcrypt-hashed passwords and JWT-based sessions
- **User preferences**: categories, keywords, sources, language, country
- **Personalized feed**: pulls articles from NewsAPI.ai based on the logged-in user's preferences
- **Search & trending**: free-text search and trending articles
- **Saved articles**: bookmark and remove articles per user
- **Caching**: in-memory TTL cache (`node-cache`) so repeated queries don't burn your free-tier quota
- **Security**: helmet, CORS, rate limiting, input validation (express-validator)
- **Centralized error handling** with consistent JSON error responses

## Project structure

```
src/
  app.js               Express app setup (middleware, routes)
  server.js            Entry point (DB connection + listen)
  config/db.js         Mongoose connection
  models/User.js       User schema, password hashing, preferences, saved articles
  middleware/
    auth.js            JWT verification ("protect" middleware)
    errorHandler.js    404 handler + centralized error formatter
    validate.js         express-validator error collector
  services/
    newsApiService.js  NewsAPI.ai integration + response normalization
    cacheService.js    getOrSet() caching wrapper
  controllers/
    authController.js
    userController.js
    newsController.js
  routes/
    authRoutes.js
    userRoutes.js
    newsRoutes.js
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```
   You need:
   - `MONGO_URI` — a running MongoDB instance (local or Atlas)
   - `JWT_SECRET` — any long random string
   - `NEWS_API_KEY` — your key from https://www.newsapi.ai (2000 requests/month free tier)

3. Run in development (auto-restart on changes):
   ```bash
   npm run dev
   ```
   Or in production:
   ```bash
   npm start
   ```

4. Check it's alive:
   ```bash
   curl http://localhost:5000/health
   ```

## API Reference

All responses follow the shape `{ success: boolean, data?, message?, details? }`.

### Auth — `/api/auth`

| Method | Route | Auth | Body | Description |
|---|---|---|---|---|
| POST | `/register` | none | `{ name, email, password }` | Create account, returns user + JWT |
| POST | `/login` | none | `{ email, password }` | Returns user + JWT |
| GET | `/me` | Bearer token | — | Returns the logged-in user |

### Users — `/api/users` (all require `Authorization: Bearer <token>`)

| Method | Route | Body | Description |
|---|---|---|---|
| GET | `/preferences` | — | Get saved preferences |
| PUT | `/preferences` | `{ categories?, sources?, keywords?, language?, country? }` | Update preferences (partial update) |
| GET | `/saved-articles` | — | List saved/bookmarked articles |
| POST | `/saved-articles` | `{ uri?, title, url, source? }` | Save/bookmark an article |
| DELETE | `/saved-articles/:articleId` | — | Remove a saved article |

### News — `/api/news`

| Method | Route | Auth | Query params | Description |
|---|---|---|---|---|
| GET | `/feed` | Bearer token | `page`, `count` | Personalized feed from the user's preferences |
| GET | `/search` | none | `keyword` (required), `lang`, `page`, `count`, `sortBy` | Free-text article search |
| GET | `/trending` | none | `lang`, `category`, `count` | Trending articles |

## Example flow

### macOS / Linux / Git Bash (curl)

```bash
# 1. Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada Lovelace","email":"ada@example.com","password":"supersecret1"}'

# Response includes a "token" — save it for the next steps

# 2. Set preferences
curl -X PUT http://localhost:5000/api/users/preferences \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"categories":["technology","science"],"language":"eng"}'

# 3. Get personalized feed
curl http://localhost:5000/api/news/feed \
  -H "Authorization: Bearer <TOKEN>"

# 4. Search
curl "http://localhost:5000/api/news/search?keyword=artificial%20intelligence"
```

### Windows PowerShell

PowerShell's `curl` is aliased to `Invoke-WebRequest`, which doesn't behave like real curl — use `Invoke-RestMethod` instead. Run these in order in the same terminal session (later commands reuse `$token`).

```powershell
# 1. Health check
Invoke-RestMethod http://localhost:5000/health

# 2. Register
$body = @{ name = "Ada"; email = "ada@example.com"; password = "supersecret1" } | ConvertTo-Json
$res = Invoke-RestMethod -Uri http://localhost:5000/api/auth/register -Method Post -Body $body -ContentType "application/json"
$token = $res.data.token
$token

# (Alternative if the user already exists) Login instead of register:
# $body = @{ email = "ada@example.com"; password = "supersecret1" } | ConvertTo-Json
# $res = Invoke-RestMethod -Uri http://localhost:5000/api/auth/login -Method Post -Body $body -ContentType "application/json"
# $token = $res.data.token

# 3. Get current user
Invoke-RestMethod -Uri http://localhost:5000/api/auth/me -Headers @{ Authorization = "Bearer $token" }

# 4. Set preferences
$body = @{ categories = @("technology","science"); language = "eng" } | ConvertTo-Json
Invoke-RestMethod -Uri http://localhost:5000/api/users/preferences -Method Put -Body $body -ContentType "application/json" -Headers @{ Authorization = "Bearer $token" }

# 5. Get preferences
Invoke-RestMethod -Uri http://localhost:5000/api/users/preferences -Headers @{ Authorization = "Bearer $token" }

# 6. Personalized feed — run twice, "fromCache" should flip to true on the 2nd call
Invoke-RestMethod -Uri http://localhost:5000/api/news/feed -Headers @{ Authorization = "Bearer $token" }

# 7. Search (no auth needed)
Invoke-RestMethod "http://localhost:5000/api/news/search?keyword=climate"

# 8. Trending (no auth needed)
Invoke-RestMethod "http://localhost:5000/api/news/trending?lang=eng"

# 9. Save an article
$body = @{ title = "Test Article"; url = "https://example.com/article1"; source = "example.com" } | ConvertTo-Json
Invoke-RestMethod -Uri http://localhost:5000/api/users/saved-articles -Method Post -Body $body -ContentType "application/json" -Headers @{ Authorization = "Bearer $token" }

# 10. Get saved articles
Invoke-RestMethod -Uri http://localhost:5000/api/users/saved-articles -Headers @{ Authorization = "Bearer $token" }
```

### Easier: Thunder Client (VS Code extension)

If you'd rather click through requests than type them:
1. Install the **Thunder Client** extension from the VS Code Extensions marketplace
2. Create a new request, set the method/URL, and add your JSON body
3. For authenticated routes, use the **Auth** tab → Bearer Token → paste the token from register/login

### Common issues

| Symptom | Cause |
|---|---|
| Server won't start, MongoDB error | `MONGO_URI` wrong or MongoDB not running/reachable |
| `401 Not authorized` on feed/preferences | Missing or expired `Authorization: Bearer <token>` header |
| `502 News provider error` | Bad/missing `NEWS_API_KEY`, or you've hit the free-tier quota |
| `409 already exists` on register | That email is already registered — log in instead |

## Design notes & things to explore further

- **Caching**: currently in-memory (per server process, cleared on restart). If you deploy multiple instances, swap `node-cache` for Redis so the cache is shared — the `cacheService.getOrSet()` interface would stay the same.
- **NewsAPI.ai quirks**: the free tier's `categoryUri` filter requires a separate lookup call to resolve category names to URIs, so this scaffold uses plain keyword search instead (simpler, still effective). If you want stricter category filtering, look at the `/suggestCategories` endpoint in their docs.
- **Rate limiting**: the global limiter protects your server and, indirectly, your news-API quota — but it's a blunt instrument. Consider a per-user quota (e.g. store request counts on the User document) if you want finer control.
- **Refresh tokens**: this scaffold uses a single long-lived JWT for simplicity. A production app would typically add short-lived access tokens + refresh tokens.
- **Testing**: no test suite is included — a good next step is adding Jest + Supertest for the auth and news routes.

## License

MIT — do whatever you like with it.
=======
[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=24246127&assignment_repo_type=AssignmentRepo)
>>>>>>> ee2ef8c6fc71370304712b41b3cd1ff0fdcb5097
