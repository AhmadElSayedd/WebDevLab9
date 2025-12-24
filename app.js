const express = require("express");
const courseRouter = require("./Routes/mongoRoutes");
require("./db");

const server = express();
const PORT = process.env.PORT || 3000;

// Middleware configuration
server.use(express.json());

// Root endpoint
server.get("/", (req, res) => {
    res.status(200).json({ 
        message: "Course Management System API",
        version: "1.0.0"
    });
});

// Course routes
server.use("/courses", courseRouter);

// Start server
server.listen(PORT, () => {
    console.log(`✓ Server running successfully on port ${PORT}`);
}); 