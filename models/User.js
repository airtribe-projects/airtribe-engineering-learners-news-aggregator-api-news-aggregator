const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: String,
    email: { type: String, unique: true },
    password: String,
    preferences: {
        categories: [String],
        languages: [String]
    }
});


module.exports = mongoose.models.User || mongoose.model('User', UserSchema);
