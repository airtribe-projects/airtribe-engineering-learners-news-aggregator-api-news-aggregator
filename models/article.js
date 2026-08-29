const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
    title: {
        type: String,
        trim: true
    },
    description: {
        type: String
    },
    url: {
        type: String,
        unique: true
    },
    source: {
        type: String,
        required: true
    },
    publishedAt: {
        type: Date,
        required: true
    },
    cachedAt: {
        type: Date,
        required: true
    }
}, {
    timestamps: true
});
articleSchema.index({ title: 'text', description: 'text' })



module.exports = mongoose.model('Article', articleSchema);
