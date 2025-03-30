require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');


const authRoutes = require('./routes/authroutes'); 
const preferencesRoutes = require('./routes/preferencesRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/news-aggregator';

app.use(express.json()); 
app.use('/api/auth', authRoutes); 
app.use('/api/user', preferencesRoutes);

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected...'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

app.get('/', (req, res) => {
    res.send('Welcome to the News Aggregator API');
});


app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
