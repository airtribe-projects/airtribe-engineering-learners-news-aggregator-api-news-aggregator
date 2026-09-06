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
        preferences: Array.isArray(preferences) ? preferences : []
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
    getAllUsers,
    clearUsers
};

