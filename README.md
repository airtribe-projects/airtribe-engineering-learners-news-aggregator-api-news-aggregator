News Aggregator API
---------------------------------------------------------
How to Run the Project
---------------------------------------------------------
1. Make sure you have Node.js and MongoDB installed and running.
2. Open the .env file and set your MONGO_URI, JWT_SECRET, and NEWS_API_KEY.
3. Open your terminal in the project folder and run: npm install
4. Start the server by running: npm start
The server should say it is listening on port 3000.

---------------------------------------------------------
Basic Commands (Curl) to Test the API
---------------------------------------------------------
Note: Replace <YOUR_TOKEN> with the token you get after logging in, and <ARTICLE_ID> with a real article ID from your database.

1. Create an Account (Sign Up)
curl -X POST http://localhost:3000/users/signup \
-H "Content-Type: application/json" \
-d '{"name":"John","email":"john@test.com","password":"password123","preferences":["technology","science"]}'

2. Log In to get your token
curl -X POST http://localhost:3000/users/login \
-H "Content-Type: application/json" \
-d '{"email":"john@test.com","password":"password123"}'

3. Get your saved preferences
curl -X GET http://localhost:3000/users/preferences \
-H "Authorization: Bearer <YOUR_TOKEN>"

4. Update your preferences
curl -X PUT http://localhost:3000/users/preferences \
-H "Authorization: Bearer <YOUR_TOKEN>" \
-H "Content-Type: application/json" \
-d '{"preferences":["sports","gaming"]}'

5. Fetch your personalized news (Based on your preferences)
curl -X GET http://localhost:3000/news \
-H "Authorization: Bearer <YOUR_TOKEN>"

6. Search for news by a specific keyword
curl -X GET http://localhost:3000/news/search/bitcoin \
-H "Authorization: Bearer <YOUR_TOKEN>"

7. Mark an article as read
curl -X POST http://localhost:3000/news/<ARTICLE_ID>/read \
-H "Authorization: Bearer <YOUR_TOKEN>"

8. Mark an article as a favorite
curl -X POST http://localhost:3000/news/<ARTICLE_ID>/favorite \
-H "Authorization: Bearer <YOUR_TOKEN>"

9. View all your read articles
curl -X GET http://localhost:3000/news/read \
-H "Authorization: Bearer <YOUR_TOKEN>"

10. View all your favorite articles
curl -X GET http://localhost:3000/news/favorites \
-H "Authorization: Bearer <YOUR_TOKEN>"

---------------------------------------------------------
How the Implementation Works
---------------------------------------------------------
- User Authentication: We use JSON Web Tokens (JWT) and bcryptjs. Passwords are encrypted before saving to the database. Routes that need protection use a middleware that checks the token.
- Fetching News: When you ask for news, the app joins your preferences (like "technology OR science") and asks NewsAPI for matching articles.
- Caching: To save API limits, the app checks if someone else asked for the same news in the last 30 minutes. If yes, it just gives you the saved articles straight from the MongoDB database. If no, it fetches from NewsAPI, saves them to MongoDB, and then gives them to you.
- Background Refresh: There is a background job that runs every 15 minutes automatically. It looks at all the recent searches in the cache and re-fetches them to make sure the database is always loaded with the freshest news without you having to wait for it.
- Deduping: Articles are saved using their URL as a unique key, so we never save the exact same article twice in the database.
