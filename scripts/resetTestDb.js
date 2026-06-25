require('dotenv').config();
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI)
    .then(async () => {
        await mongoose.connection.collection('users').deleteMany({});
        console.log('Test database cleared');
        await mongoose.disconnect();
        process.exit(0);
    })
    .catch((err) => {
        console.error('Failed to reset test database', err);
        process.exit(1);
    });
