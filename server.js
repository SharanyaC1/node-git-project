const express = require("express");
const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Route 1
app.get("/", (req, res) => {
    res.send("🚀 Node.js App is Running Successfully!");
});

// Route 2
app.get("/about", (req, res) => {
    res.json({
        message: "This is a demo Node.js project pushed to GitHub",
        status: "Running"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});