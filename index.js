require("dotenv").config(); // Load environment variables
const express = require("express");
const connectDB = require("./config/db");
const userRoutes = require("./routes/user.routes");
const hotelRoutes = require("./routes/hotel.routes");
const roomRoutes = require("./routes/room.routes");
const authRoutes = require("./routes/auth.routes");
const categoryRoutes = require("./routes/category.routes");
const equipmentRoutes = require("./routes/equipment.routes");
const favoriteRoutes = require("./routes/favorite.routes");
const errorHandler = require("./middlewares/error.middleware");
const AppError = require("./utils/appError.util");

const app = express();
const PORT = process.env.PORT || 3030;

// Middleware
app.use(express.json()); // Parse JSON requests

// Routes
app.get("/", (req, res) => {
    res.send("<h1>Hello 🚀</h1>");
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/hotel", hotelRoutes);
app.use("/api/room", roomRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/equipments", equipmentRoutes);
app.use("/api/favorites", favoriteRoutes);

// Global error handler (MUST be after routes)
app.use(errorHandler);

// Start server only after DB connection
const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    } catch (err) {

        console.error("❌ Server failed to start:", err.message);
        process.exit(1);
    }
};

startServer();
