const db = require('../models');

async function connectDatabase() {
    try {
        await db.sequelize.authenticate();
        console.log('Database Connected Succesfully');

        await db.sequelize.sync({ alter: true });
        console.log('Database syncronized');
    } catch (err) {
        console.error('Database connection failed;', err.message);
        process.exit(1);
    }
}

module.exports = connectDatabase;