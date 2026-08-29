const express = require('express');
const userRoutes = require('./routes/user.js');
const newsRoutes = require('./routes/news.js')
const connectDB = require('./config/db.js');
const { notFound, errorHandler } = require('./middlewares/errorMiddleware.js');
const { protect } = require('./middlewares/authMiddleware.js');
const { startNewsCacheRefresh } = require('./jobs/refreshNewsCache.js');
const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mount the user routes under a specific API prefix
app.use('/users', userRoutes);
app.use('/news', protect, newsRoutes)

// Must be mounted after all routes
app.use(notFound);
app.use(errorHandler);

connectDB().then(() => {
    // Start the server only after a successful database connection
    app.listen(port, (err) => {
        if (err) {
            return console.log('Something bad happened', err);
        }
        console.log(`Server is listening on ${port}`);
        
        // Start background cache refresh job
        startNewsCacheRefresh();
        console.log('Background cache refresh job scheduled.');
    });
}).catch((err) => {
    console.error('Failed to connect to database. Server not started.', err);
});



module.exports = app;