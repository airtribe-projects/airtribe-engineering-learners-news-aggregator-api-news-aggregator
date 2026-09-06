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
    getAllUsers,
    clearUsers
};
