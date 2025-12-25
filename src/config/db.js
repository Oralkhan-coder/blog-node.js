require('dotenv').config();
const { MongoClient } = require('mongodb');

const dbUrl = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME;

let db;

async function connectDb() {
    const client = new MongoClient(dbUrl);
    await client.connect();
    db = client.db(dbName);
    console.log(`Connected to database: ${dbName}`);
}

function getDb() {
    if (!db) {
        throw new Error('Database not connected. Call connectDb first.');
    }
    return db;
}

module.exports = { connectDb, getDb };