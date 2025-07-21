require('dotenv').config();
const express = require('express');
const mongoose = require('./config/db');

const authRoutes = require('./routes/authRoute');
const prefRoutes = require('./routes/preferencesRoute');
const newsRoutes = require('./routes/newsRoute');

const app = express();
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/preferences', prefRoutes);
app.use('/api/news', newsRoutes);

app.get('/', (req, res) => res.send('News Aggregator API is running'));

const PORT = process.env.PORT;

app.listen(PORT, (err) => {
    if (err) {
        return console.log('Something bad happened', err);
    }
    console.log(`Server is listening on ${PORT}`);
});


// module.exports = app;
