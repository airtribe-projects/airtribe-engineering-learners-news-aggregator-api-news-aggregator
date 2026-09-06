require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const authRoutes = require('./routes/authRoutes');
const preferenceRoutes = require('./routes/preferenceRoutes');
const newsRoutes = require('./routes/newsRoutes');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Handle invalid / malformed JSON body payloads
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: 'Invalid JSON payload' });
    }
    next(err);
});

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./docs/swagger.json');

// Swagger UI Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerDocument);
});

// Mount routes at root and /users for dual compatibility
app.use('/', authRoutes);
app.use('/users', authRoutes);
app.use('/', preferenceRoutes);
app.use('/users', preferenceRoutes);
app.use('/', newsRoutes);
app.use('/news', newsRoutes);

// 404 handler for undefined routes
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// Centralized error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled application error:', err);
    res.status(err.status || err.statusCode || 500).json({
        error: err.message || 'Internal server error'
    });
});

const newsService = require('./services/newsService');

if (require.main === module) {
    app.listen(port, (err) => {
        if (err) {
            return console.log('Something bad happened', err);
        }
        console.log(`Server is listening on ${port}`);
        // Start periodic background cache refresh
        newsService.startPeriodicNewsRefresh();
    });
}

module.exports = app;