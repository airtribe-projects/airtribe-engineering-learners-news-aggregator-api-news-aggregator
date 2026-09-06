// In-memory data store for users
const users = [];

const findByEmail = (email) => {
    if (!email) return null;
    return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
};

const createUser = ({ name, email, password, preferences = [] }) => {
    const newUser = {
        id: users.length + 1,
        name: name || '',
        email,
        password,
        preferences: Array.isArray(preferences) ? preferences : [],
        readArticles: [],
        favoriteArticles: []
    };
    users.push(newUser);
    return newUser;
};

const updateUserPreferences = (email, preferences) => {
    const user = findByEmail(email);
    if (!user) return null;

    if (Array.isArray(preferences)) {
        user.preferences = preferences;
    } else if (typeof preferences === 'string') {
        user.preferences = [preferences];
    } else if (preferences && typeof preferences === 'object') {
        user.preferences = preferences;
    } else {
        user.preferences = [];
    }

    return user.preferences;
};

const getUserPreferences = (email) => {
    const user = findByEmail(email);
    return user ? user.preferences : null;
};

const markArticleAsRead = (email, article) => {
    const user = findByEmail(email);
    if (!user) return null;

    if (!user.readArticles) {
        user.readArticles = [];
    }

    const exists = user.readArticles.some(a => a.id === article.id || (article.url && a.url === article.url));
    if (!exists) {
        user.readArticles.push({
            ...article,
            readAt: new Date().toISOString()
        });
    }

    return user.readArticles;
};

const markArticleAsFavorite = (email, article) => {
    const user = findByEmail(email);
    if (!user) return null;

    if (!user.favoriteArticles) {
        user.favoriteArticles = [];
    }

    const exists = user.favoriteArticles.some(a => a.id === article.id || (article.url && a.url === article.url));
    if (!exists) {
        user.favoriteArticles.push({
            ...article,
            favoritedAt: new Date().toISOString()
        });
    }

    return user.favoriteArticles;
};

const getReadArticles = (email) => {
    const user = findByEmail(email);
    return user ? (user.readArticles || []) : [];
};

const getFavoriteArticles = (email) => {
    const user = findByEmail(email);
    return user ? (user.favoriteArticles || []) : [];
};

const getAllUsers = () => {
    return users;
};

const clearUsers = () => {
    users.length = 0;
};

module.exports = {
    users,
    findByEmail,
    createUser,
    updateUserPreferences,
    getUserPreferences,
    markArticleAsRead,
    markArticleAsFavorite,
    getReadArticles,
    getFavoriteArticles,
    getAllUsers,
    clearUsers
};

