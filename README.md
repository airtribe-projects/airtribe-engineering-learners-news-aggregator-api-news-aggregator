[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=21226181&assignment_repo_type=AssignmentRepo)
Description

A RESTful API built with Node.js and Express.js that aggregates personalized news articles based on user preferences, with JWT-based authentication and external API integration.

Tech Stack

Node.js

Express.js

JWT (Authentication)

Bcrypt (Password Hashing)

Axios (API Integration)

Jest + Supertest (Testing)

Setup Instructions
git clone <repo-url>
cd personalized-news-api
npm install

Create a .env file:

PORT=4000
JWT_SECRET=your_secret_key
GNEWS_API_KEY=your_api_key

Run locally:

npm run dev

Run tests:

npm run test
