const mongoose = require("mongoose");
const path = require("path");

// 1. Explicitly point to the .env file in the server root
// '..' moves up from 'configs' to 'src', and the next '..' moves to 'server'
require("dotenv").config({ path: path.resolve(__dirname, "../../.env") });

const connect = () => {
    console.log("Debug: DB_URL is", process.env.DB_URL); // Verify it prints the string now
    return mongoose.connect(process.env.DB_URL);
};

module.exports = connect;