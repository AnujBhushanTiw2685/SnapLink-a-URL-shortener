const mongoose = require("mongoose");
require("dotenv").config(process.env.DB_URL);

const connect = () => {
    // DIRECTLY use the local string here for testing
    return mongoose.connect("mongodb://127.0.0.1:27017/urlshortener");
};

module.exports = connect;