const axios = require('axios');
require('dotenv').config();

const fetchNews = async (categories, languages) => {
    try {
        const apiKey = process.env.NEWS_API_KEY;
        const categoryQuery = categories.join(",");
        const languageQuery = languages.join(",");

        const response = await axios.get(`https://newsapi.org/v2/top-headlines`, {
            params: {
                category: categoryQuery,
                language: languageQuery,
                apiKey: apiKey
            }
        });

        return response.data.articles;  
    } catch (error) {
        console.error("Error fetching news:", error.message);
        throw new Error("Failed to fetch news from the external API.");
    }
};

module.exports = { fetchNews };
