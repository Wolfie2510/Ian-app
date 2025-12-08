const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();

const db = require("./config/db"); // make sure this path is correct
const authRoutes = require("./config/routes/auth");
const driverRoutes = require("./config/routes/driverRoutes");

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/drivers", driverRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
