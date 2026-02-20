require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose'); // load mongoose first
const Listing = require('../Models/listing.js'); // your model
const initData = require('./data.js'); // your sample data

console.log("Mongo URI:", process.env.URI);

async function main() {
    try {
        // connect to MongoDB
        await mongoose.connect(process.env.URI);
        console.log("✅ Connected to MongoDB");

        // initialize database
        await initDB();
    } catch (err) {
        console.error("❌ DB connection error:", err);
    } finally {
        // close connection
        mongoose.connection.close();
        console.log("MongoDB connection closed");
    }
}

const initDB = async () => {
    await Listing.deleteMany({});
    const dataWithOwner = initData.data.map(obj => ({
        ...obj,
        owner: "6872755e10019297f53844ad"
    }));
    await Listing.insertMany(dataWithOwner);
    console.log("✅ Data initialized");
};

// call main AFTER all requires
main();
