require("dotenv").config(); // Load this FIRST
const connect = require('./configs/db.js'); // Note: Adjust path if needed based on your folder structure
const app = require('./index.js');

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
    try {
        await connect();
        console.log(`Server is running on ${PORT}`);
        console.log("Database connected successfully");
    } catch (error) {
        console.log("DB Connection Error:", error.message);
    }
});



