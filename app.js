require('dotenv').config();
const express = require('express');

const app = express();
const port = process.env.PORT ;

// We can use the mongoose library to connect to MongoDB
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('Failed to connect to MongoDB', err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const userRoutes = require('./routes/user.routes');
const newsRoutes = require('./routes/news.routes');


app.use('/users', userRoutes);
app.use('/news', newsRoutes);

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server is listening on ${port}`);
    });
}

module.exports = app;