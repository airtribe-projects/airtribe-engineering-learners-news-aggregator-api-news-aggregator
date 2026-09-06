const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const authRoutes = require('./routes/authRoutes');
const preferenceRoutes = require('./routes/preferenceRoutes');
const newsRoutes = require('./routes/newsRoutes');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mount routes at root and /users for dual compatibility
app.use('/', authRoutes);
app.use('/users', authRoutes);
app.use('/', preferenceRoutes);
app.use('/users', preferenceRoutes);
app.use('/', newsRoutes);
app.use('/news', newsRoutes);


if (require.main === module) {
    app.listen(port, (err) => {
        if (err) {
            return console.log('Something bad happened', err);
        }
        console.log(`Server is listening on ${port}`);
    });
}

module.exports = app;