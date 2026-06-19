const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const path = require("path");
const fs = require("fs");


dotenv.config();
const app = express();

// app.use(cors());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use("/uploads", express.static("uploads"));

connectDB();

// Routes
// app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/admin", require("./routes/adminRoutes"));

const routesPath = path.join(__dirname, "./routes");
    fs.readdirSync(routesPath).forEach((file) => {
      if (file.endsWith(".js")) {
        const route = require(path.join(routesPath, file));
        app.use("/api", route);
      }
    }); 


app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MzEwMGI1Yzk5MTYzODUxOTQ5YTQ1NSIsImlhdCI6MTc2NDgxOTg3OSwiZXhwIjoxNzY0OTA2Mjc5fQ.4RlKv10-U1_xFHMbujNZPOo81PHD6urdFOrTSUtV2ls