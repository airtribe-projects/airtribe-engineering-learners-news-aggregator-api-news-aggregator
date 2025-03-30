const { fetchNews } = require('../services/newsService');
const User = require('../models/User');

const getNewsForUser = async (req, res) => {
    try {
        
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const { categories, languages } = user.preferences;

        if (!categories || !languages) {
            return res.status(400).json({ message: "User preferences are missing." });
        }

        
        const news = await fetchNews(categories, languages);
        res.json({ news });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getNewsForUser };
