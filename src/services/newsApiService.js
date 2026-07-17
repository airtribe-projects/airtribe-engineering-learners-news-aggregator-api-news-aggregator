const axios = require('axios');
const ApiError = require('../utils/ApiError');

const BASE_URL = process.env.NEWS_API_BASE_URL || 'https://eventregistry.org/api/v1';
const API_KEY = process.env.NEWS_API_KEY;

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

/**
 * Low-level call to NewsAPI.ai's /article/getArticles endpoint.
 * Docs: https://newsapi.ai/documentation?tab=searchArticles
 */
async function getArticlesRaw(body) {
  if (!API_KEY) {
    throw new ApiError(500, 'NEWS_API_KEY is not configured on the server');
  }

  try {
    const response = await client.post('/article/getArticles', {
      action: 'getArticles',
      resultType: 'articles',
      dataType: ['news'],
      articlesSortBy: 'date',
      articlesSortByAsc: false,
      articlesCount: 20,
      articlesPage: 1,
      includeArticleImage: true,
      apiKey: API_KEY,
      ...body,
    });
    return response.data;
  } catch (err) {
    if (err.response) {
      // NewsAPI.ai returned an error (bad key, quota exceeded, bad params, etc.)
      throw new ApiError(
        err.response.status === 429 ? 429 : 502,
        `News provider error: ${err.response.data?.error || err.response.statusText}`
      );
    }
    if (err.request) {
      throw new ApiError(504, 'News provider did not respond in time');
    }
    throw err;
  }
}

/**
 * Normalizes NewsAPI.ai's article shape into a simpler, consistent shape
 * so the rest of our API (and any frontend) doesn't need to know about
 * the provider's internal structure.
 */
function normalizeArticle(article) {
  return {
    uri: article.uri,
    title: article.title,
    body: article.body ? article.body.slice(0, 500) : '',
    url: article.url,
    image: article.image || null,
    source: article.source?.title || article.source?.uri || 'Unknown',
    author: article.authors?.map((a) => a.name).join(', ') || null,
    language: article.lang,
    publishedAt: article.dateTimePub || article.dateTime,
    sentiment: typeof article.sentiment === 'number' ? article.sentiment : null,
  };
}

function normalizeResponse(raw) {
  const results = raw?.articles?.results || [];
  return {
    totalResults: raw?.articles?.totalResults || 0,
    page: raw?.articles?.page || 1,
    pages: raw?.articles?.pages || 1,
    articles: results.map(normalizeArticle),
  };
}

/**
 * Search articles by free-text keyword.
 */
async function searchArticles({ keyword, lang = 'eng', page = 1, count = 20, sortBy = 'date' }) {
  const raw = await getArticlesRaw({
    keyword,
    keywordsLoc: 'title,body',
    lang,
    articlesPage: page,
    articlesCount: count,
    articlesSortBy: sortBy,
  });
  return normalizeResponse(raw);
}

/**
 * Fetch articles matching a user's saved preferences
 * (categories act as keywords since free-tier category URIs require lookup calls).
 */
async function fetchByPreferences({ categories = [], keywords = [], sources = [], language = 'eng' }, { page = 1, count = 20 } = {}) {
  const combinedKeywords = [...categories, ...keywords].join(' OR ');

  const body = {
    lang: language,
    articlesPage: page,
    articlesCount: count,
  };

  if (combinedKeywords) {
    body.keyword = combinedKeywords;
    body.keywordsLoc = 'title,body';
  }

  if (sources.length) {
    body.sourceUri = sources;
  }

  // If the user has no preferences at all, fall back to general top news
  if (!combinedKeywords && !sources.length) {
    body.keyword = 'news';
  }

  const raw = await getArticlesRaw(body);
  return normalizeResponse(raw);
}

/**
 * Trending / top articles for a given language and optional category keyword.
 */
async function fetchTrending({ language = 'eng', category, count = 20 } = {}) {
  const body = {
    lang: language,
    articlesCount: count,
    articlesSortBy: 'socialScore',
  };
  if (category) {
    body.keyword = category;
    body.keywordsLoc = 'title';
  } else {
    body.keyword = 'news';
  }

  const raw = await getArticlesRaw(body);
  return normalizeResponse(raw);
}

module.exports = { searchArticles, fetchByPreferences, fetchTrending };
