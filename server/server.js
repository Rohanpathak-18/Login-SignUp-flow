const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authroutes");

const app = express();

app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to the Portfolio API");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});